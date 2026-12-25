The school office pins notices on a board. Before that, every line is cleaned.

- A **phone number** is a run of **exactly 10 digits**: the characters just before and after it are not digits. Replace its first 8 digits with `XXXXXXXX` and keep the last 2. So `call 9812345670` becomes `call XXXXXXXX70`. Runs of any other length stay as they are.
- Every run of two or more spaces becomes one space.

**Write the function `tidy(line)`.** It returns a tuple `(new_line, hidden)`, where `hidden` is the number of phone numbers you hid.

The program around your function prints `hidden` and then the new line inside square brackets, so that spaces at the ends are visible.
