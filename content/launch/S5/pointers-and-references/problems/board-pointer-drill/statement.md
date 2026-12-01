In the coding club, Meera ma'am writes a short program on the board every Friday and asks, "What does this print?" The programs use only boxes and arrows. To check the class answers fast, you will write a program that runs her scripts.

There are **boxes** and **variables**. A box holds one number. A variable is a name with an arrow: it points to one box, or to nothing (`null`). Every variable starts as `null`. Many variables can point to the same box.

Each line of a script is one of these six forms (`x` and `y` are variable names, `v` is a number):

| Line | What it does |
|---|---|
| `x = new v` | Makes a **new** box holding `v`. Now `x` points to it. |
| `x = y` | `x` now points to the box `y` points to (or to `null` if `y` is `null`). No box is copied. |
| `x = null` | `x` now points to nothing. |
| `x.val = v` | Puts `v` into the box `x` points to. Every variable that points to that box sees the change. |
| `print x` | Prints the number in the box `x` points to, or `null` if `x` points to nothing. |
| `same x y` | Prints `YES` if `x` and `y` point to the **same box**, else `NO`. Two `null` variables count as the same. |

This is exactly how Java references work, and how C++ pointers to objects work.

**Print the output of the script, one line for every `print` and `same` line.**

Write the function `runScript(lines)` (in Python: `run_script`). It runs the lines in order and returns the printed lines. In C, write `run_line(line)`, which runs one line and prints its output.

Some facts to keep in mind:

- `same` asks about boxes, not numbers. Two different boxes that both hold 7 give `NO`.
- `x = new v` never changes the box `x` pointed to before. That box stays as it was for every other variable.
- A line `x.val = v` only appears when `x` points to a box.
- The script has at least one `print` or `same` line.
