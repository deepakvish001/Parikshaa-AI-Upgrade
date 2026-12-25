## Problem

**In which order do the four blocks of a `try` statement run for each kind of sheet?**

```text
Input   Output
3       pass: try else finally
72      absent: try finally
0       redo: try except finally
ab
```

For 72 nothing fails, so `try`, `else`, `finally` are logged. For 0 the `return` leaves from `try`, so only `try` and `finally` appear. For `ab` the log is `try`, `except`, `finally`.

## Understand The Problem

- `finally` runs however the statement is left: by the end, by `return` or by an error.
- An error from `else` passes `finally` first and then reaches the caller, which logs `caught`.

> **Note:** the `except` block only guards the `try` block, not the `else` block.

## Coming Up With The Solution

### Example 1: a mark that is too big

Take the text `120`. The word `try` is logged and `int` gives 120, which is not negative and not 0. No error, so `else` runs and logs `else`. It raises `ValueError`. Before the error leaves, `finally` logs `finally`. The caller catches it and logs `caught`.

**Why this example?** it shows that the same kind of error is treated differently depending on the block that raised it.

### Brute force

Sort each text into one of five cases with `if` statements and write the whole log for every case. It prints the right lines, but it repeats the words and does not show how Python runs the blocks.

### Optimal

One `try` statement gives the whole order for free. Put the risky conversion in `try`, the handler in `except ValueError`, the work that needs a good mark in `else`, and the closing word in `finally`. Python then runs `finally` on every path, including early returns and errors.

## Writing The Solution

Read the input, call `grade`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: putting the check for marks above 100 inside `try`, so the program's own `except` turns it into `redo`.

**`except` guards only `try`, and `finally` always runs.**
