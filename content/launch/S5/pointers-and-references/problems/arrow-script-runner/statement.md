**Run a script of commands on boxes and variables, and print what each `print` command shows.** A **box** has a number `val` and an arrow `next` (to a box or `null`). A **variable** (1 to 6 small letters) holds an arrow to a box, or `null`, never a box itself. `X`, `Y` are variables and `V` a number.

| Command | What it does |
|---|---|
| `X = new V` | Makes a new box with `val = V` and `next = null`. `X` points to it. |
| `X = Y` | `X` points to the same box as `Y`. No box is copied. `Y` can be `null`. |
| `X = Y.next` | `X` points to the box that `Y`'s box points to (maybe `null`). |
| `X.next = Y` | The `next` of `X`'s box points to `Y`'s box. `Y` can be `null`. |
| `X.val = V` | The `val` of `X`'s box becomes `V`. |
| `print X` | Prints the `val` of every box from `X`'s box following `next`; if `X` is `null`, prints `null`. |

A variable is assigned before it is read; `X` in `X.next = …` and `X.val = …`, and `Y` in `X = Y.next`, are never `null`; and no chain ever loops.

Write a function `runScript(cmds)` (in Python and C: `run_script`) that runs the commands in order and returns (in C: prints) the printed lines. Use real objects, or an array pool: box `i` has `val[i]` and `next[i]`, and a variable holds a box number, `0` for `null`.

> **Note:** `X.val = …` and `X.next = …` change a box, so every variable on that box sees it. `X = …` moves only `X`.
