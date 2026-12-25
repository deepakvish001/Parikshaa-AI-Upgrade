A school clerk enters the marks of each answer sheet as text. The head teacher wants a log of the steps the program took for every sheet.

**Write the function `grade(text, log)`.** It appends words to the list `log` as it works, using one `try` statement:

- At the start of the `try` block, append `try`. Then convert `text` with `int`.
- A mark below 0 raises `ValueError` there. A mark of exactly 0 returns `absent` straight from the `try` block.
- In `except ValueError` (bad text or a negative mark), append `except` and return `redo`.
- In `else`, append `else`. A mark above 100 raises `ValueError` there. Otherwise return `pass` for 35 or more, else `fail`.
- In `finally`, append `finally`. It must run for every sheet.

The program around it is written for you. It calls `grade` for each sheet. If a `ValueError` comes out of the function, it appends `caught` to the log and takes the result `rejected`.
