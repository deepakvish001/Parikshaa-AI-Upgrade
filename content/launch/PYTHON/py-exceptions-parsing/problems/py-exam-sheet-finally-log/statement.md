Grade one answer sheet with one `try` statement, logging which parts of it ran.

**Write the function `grade(text, log)`.** It appends words to the list `log` as it works:

- At the start of the `try` block, append `try`. Then convert `text` with `int`.
- A mark below 0 raises `ValueError` there. A mark of exactly 0 returns `absent` straight from the `try` block.
- In `except ValueError` (bad text or a negative mark), append `except` and return `redo`.
- In `else`, append `else`. A mark above 100 raises `ValueError` there. Otherwise return `pass` for 35 or more, else `fail`.
- In `finally`, append `finally`. It must run for every sheet.

The program around it calls `grade` for each sheet. If a `ValueError` comes out of the function, it appends `caught` to the log and takes the result `rejected`.
