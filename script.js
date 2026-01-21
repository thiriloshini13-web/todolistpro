// Select elements
const input = document.querySelector("input");
const button = document.querySelector("button");
const ul = document.querySelector("ul");

button.addEventListener("click", addTask);

function addTask() {
const taskText = input.value.trim();
if (taskText === "") return;

  // Create list item
const li = document.createElement("li");

  // Left section (checkbox + text)
const leftDiv = document.createElement("div");
leftDiv.style.display = "flex";
leftDiv.style.alignItems = "center";
leftDiv.style.gap = "8px";

const checkbox = document.createElement("input");
checkbox.type = "checkbox";

const span = document.createElement("span");
span.textContent = taskText;

checkbox.addEventListener("change", () => {
    span.classList.toggle("completed");
});

leftDiv.appendChild(checkbox);
leftDiv.appendChild(span);

  // Right section (Edit + Delete buttons)
const rightDiv = document.createElement("div");
rightDiv.style.display = "flex";
rightDiv.style.gap = "6px";

  // Edit button
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.style.backgroundColor = "#facc15";
editBtn.style.padding = "4px 8px";
editBtn.style.fontSize = "12px";

editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = span.textContent;
    editInput.style.fontSize = "12px";

    leftDiv.replaceChild(editInput, span);
    editBtn.textContent = "Save";

    editBtn.onclick = () => {
        if (editInput.value.trim() !== "") {
        span.textContent = editInput.value.trim();
        leftDiv.replaceChild(span, editInput);
        editBtn.textContent = "Edit";
        }
    };
    }
});

  // Delete button
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.style.backgroundColor = "#ef4444";
deleteBtn.style.padding = "4px 8px";
deleteBtn.style.fontSize = "12px";

deleteBtn.addEventListener("click", () => {
    if (confirm("Delete this task?")) {
    li.remove();
    }
});

rightDiv.appendChild(editBtn);
rightDiv.appendChild(deleteBtn);

li.appendChild(leftDiv);
li.appendChild(rightDiv);
ul.appendChild(li);

input.value = "";
}

// Add task on Enter key
input.addEventListener("keypress", (e) => {
if (e.key === "Enter") {
    addTask();
}
});
