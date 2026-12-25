## Problem

**Which wrapper lets only calls with positive whole numbers reach the function?**

```text
Input               Output
3                   issued 17 to 4
issue 4 17          rejected
issue 0 9           renewed 17 for 4 by 3
renew 4 17 days=3   ran 2 out 1
```

The first call is good and prints what `issue` returns. The second has member `0`, so a `ValueError` is raised and `issue` never runs. The third is good, with `days` passed by name. So two real runs and one book out.

## Understand The Problem

- Both positional and named arguments must be checked.
- A refused call leaves no trace: the run count and the books out do not change.

> **Note:** an argument that was not passed, such as the default `days`, is not checked.

## Coming Up With The Solution

### Example 1: one bad renewal

Take `renew(6, 2, days=True)`. The wrapper receives `args = (6, 2)` and `kwargs = {"days": True}`. It looks at `6`, which passes, then `2`, which passes, then `True`. The type of `True` is `bool`, not `int`, so the wrapper raises `ValueError`. The line `return fn(...)` is never reached.

**Why this example?** the bad value hides in a named argument and looks like a number to `isinstance`.

### Brute force

Put the same `if` at the top of `issue` and of `renew`. It works, but every new desk function needs the lines again, and one that is forgotten accepts anything.

### Optimal

A decorator is a function that takes `fn` and returns a new function. Write `wrapper(*args, **kwargs)` so it accepts any call. Go through `args` and `kwargs.values()`; if a value's exact type is not `int`, or it is not above zero, raise. Only after the whole loop call `fn` and return its result. The work is a few steps for each call.

## Writing The Solution

Read the input, call `positive_only`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `isinstance(x, int)`, which accepts `True`, or forgetting to return the result, so the program prints `None`.

**Check everything first, call once, and hand the result back.**
