**Run a script of boxes and variables, and print one line for every `print` and `same` line.** A box holds one number. A variable points to one box, or to nothing (`null`); all start as `null`, and many can point to one box. `x`, `y` are variables and `v` a number.

| Line | What it does |
|---|---|
| `x = new v` | Makes a **new** box holding `v`; `x` points to it. |
| `x = y` | `x` points to the box of `y` (or `null`). No box is copied. |
| `x = null` | `x` points to nothing. |
| `x.val = v` | Puts `v` in the box of `x`. Every variable on that box sees it. |
| `print x` | Prints the number in the box of `x`, or `null`. |
| `same x y` | `YES` if `x` and `y` point to the **same box**, else `NO`. Two `null`s are the same. |

Write the function `runScript(lines)` (in Python: `run_script`), which returns the printed lines. In C, write `run_line(line)`, which runs one line and prints its output.

- `same` asks about boxes, not numbers: two boxes holding 7 give `NO`.
- `x = new v` never changes the box `x` pointed to before.
- `x.val = v` appears only when `x` points to a box.
- There is at least one `print` or `same` line.
