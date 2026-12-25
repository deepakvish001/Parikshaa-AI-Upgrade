## Problem

**Which four functions describe themselves well enough for a help desk to call them?**

```text
Input                    Output
2                        22
call meal_packets 12 8   slate(scene: str, take: int) -> str
help slate               Text for the clapper board.
```

`12` crew and `8` extras are `20` people, so `2` spares and `22` packets. The help for `slate` is built from its annotations and then shows its docstring.

## Understand The Problem

- The signature line is made from `__annotations__`, so a missing note changes the output.
- The driver converts each word with the annotated type before calling you.

> **Note:** Python itself never converts by annotation; this driver chooses to.

## Coming Up With The Solution

### Example 1: a scene code with zeros

Take `call slate 05 2`. The driver reads the notes of `slate`: `str` for `scene` and `int` for `take`. It calls `str("05")` and `int("2")`, then `slate("05", 2)`, which returns `scene 05 take 2`. Had `scene` been noted as `int`, the zero would be lost.

**Why this example?** the annotation decides what value the function receives.

### Brute force

Keep a second table by hand with every help text and type, and choose with `if`. It works, but the table and the code drift apart when a function changes.

### Optimal

Put the facts on the function itself. A string written as the first statement of the body is stored in `__doc__`. Each `name: type` and the `-> type` are stored in the dictionary `__annotations__`, in order. One driver can then serve any function.

## Writing The Solution

Read the input, call `shoot_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing the help as a `#` comment. Comments vanish when the code is compiled, so `__doc__` stays `None`.

**A docstring and annotations travel with the function, and a program can read them.**
