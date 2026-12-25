## Problem

**Which decorator logs every call and still keeps the function's own name and help text?**

```text
Input   Output
2       -> fare(5)
F 5     <- fare 20
S 3 2   -> seat(3, 2)
        <- seat 3B
```

Each call prints one line before and one after. The values are 20 rupees and seat `3B`.

## Understand The Problem

- A call that raises has no `<-` line; it has a `!!` line.
- The exception must reach the program, which prints `rejected`.
- Help reads `__name__` and `__doc__` of the decorated function.

> **Note:** without extra work those two belong to the wrapper, not to your function.

## Coming Up With The Solution

### Example 1: a rejected seat

Call `seat(0, 2)`. The wrapper prints `-> seat(0, 2)` and calls the real function, which raises `ValueError`. The `except` part prints `!! seat` and uses a bare `raise`. The program catches the error and prints `rejected`.

**Why this example?** it shows the order of the three lines when something goes wrong.

### Brute force

Write the `print` lines around every call in the main program and keep the names in a table. A new function or a changed docstring then needs edits in several places.

### Optimal

Put the logging in one wrapper. Mark it with `@functools.wraps(fn)` so it takes over the name and docstring of `fn`. Print the arrow line, call `fn` inside `try`, and in `except` print `!!` and `raise` again. After a normal call, print the value and return it.

## Writing The Solution

Read the input, call `logged`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: forgetting `wraps`; every log still looks right, but the help screen says `wrapper: None`.

**A decorator should add its own job and leave everything else as it was.**
