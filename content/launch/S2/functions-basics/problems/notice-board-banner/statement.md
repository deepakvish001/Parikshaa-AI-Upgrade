Meera Ma'am teaches art at a school in Nagpur. Every week she sticks new notices on the school notice board, and each notice sits inside a paper banner. The old dot printer in the staff room prints these banners as a **box of `#` with `.` inside**.

A box has a width `w` (characters in each line) and a height `h` (number of lines):

- The **top row** and the **bottom row** are full: `w` characters `#`.
- Every row **between them** is hollow: one `#`, then `w - 2` dots, then one `#`.

Small boxes follow the same idea, and here is exactly what they look like:

- If `h = 1`, the top row is also the bottom row. The box is **only one full row**.
- If `h = 2`, the box is **two full rows** and has no hollow rows.
- If `w = 1`, every line of the box is a **single `#`**. If `w = 2`, a hollow row is `##` with no dots.

You get `t` boxes. **Print every box, line by line, in the order of the input.** Print the boxes one after another with **no blank line** between them.

Write three void functions:

- `printFullRow(w)` prints one full row;
- `printHollowRow(w)` prints one hollow row;
- `printBox(w, h)` prints the whole box, and it should use the other two.
