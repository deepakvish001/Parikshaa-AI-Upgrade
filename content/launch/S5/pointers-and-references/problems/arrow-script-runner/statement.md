In the second-year lab of the Nagpur polytechnic, Kabir and his team are building **Teer**, a tiny language for drawing arrows between boxes. Before they add loops and functions, they need the core: a program that reads a Teer script and runs it. You will write that core.

A Teer script works with **boxes** and **variables**. A box has two fields: `val`, a whole number, and `next`, an arrow to another box or `null`. A variable is a name (1 to 6 small letters) that holds an arrow to a box, or `null`. Variables never hold a box itself, only an arrow to it.

There are six kinds of commands. `X` and `Y` are variable names and `V` is a number.

| Command | What it does |
|---|---|
| `X = new V` | Makes a new box with `val = V` and `next = null`. `X` now points to it. |
| `X = Y` | `X` now points to the same box as `Y` (or is `null` if `Y` is `null`). No box is copied. `Y` can also be the word `null`. |
| `X = Y.next` | `X` now points to the box that `Y`'s box points to (maybe `null`). |
| `X.next = Y` | The `next` arrow of `X`'s box now points to `Y`'s box. `Y` can be the word `null`. |
| `X.val = V` | The `val` of `X`'s box becomes `V`. |
| `print X` | Prints the `val` of every box on the chain from `X`'s box, following `next` until `null`. If `X` is `null`, prints the word `null`. |

**Run the script and print what each `print` command shows.**

The script is always fair: a variable is assigned before it is read, `X` in `X.next = …`, `X.val = …` and `Y` in `X = Y.next` are never `null`, and no command ever makes a chain of arrows that comes back to itself, so every `print` ends.

Write a function `runScript(cmds)` (in Python and C: `run_script`) that runs the commands in order and returns (in C: prints) the printed lines. You can use real objects (Java and Python variables are references, C++ has pointers) or the array pool from the lesson: box `i` has `val[i]` and `next[i]`, and a variable holds a box number, with `0` for `null`.

> **Note:** Before each command, ask: "Does this change a **box**, or does it move an **arrow** of a variable?" `X.val = …` and `X.next = …` change a box, so every variable that points to that box sees the change. `X = …` moves only `X`.
