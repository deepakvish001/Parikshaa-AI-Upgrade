## Problem

**How can many different low-level errors become one `BookingError` that still remembers what really failed?**

```text
Input      Output
2 3        360
agra 120   unknown station <- KeyError
pune 300   bad seat count <- ValueError
agra 3
delhi 2
pune two
```

`agra 3` is fine and costs `3 * 120 = 360`. For `delhi 2` the lookup `fares["delhi"]` raises `KeyError`. For `pune two` the call `int("two")` raises `ValueError`. Both are wrapped and kept as the cause.

## Understand The Problem

- The order of the five checks matters: a request with two mistakes reports only the first.
- `long request` and `no seats` are your own decisions, so no Python error stands behind them.
- `int()` decides what a number is, so `+2` and `007` are numbers.

> **Note:** `split()` without an argument also handles many spaces and an empty line.

## Coming Up With The Solution

### Example 1: a request with two mistakes

Take the table `kota 80` and the request `kotaa two`. There are two words, so the first two checks pass. The lookup of `kotaa` raises `KeyError`, and we raise `BookingError("unknown station") from e`. The seat word is never read, although it is also wrong.

**Why this example?** it shows that the earlier check wins and that its own error becomes the cause.

### Brute force

Test everything with `if` before doing it, and build a new error object to put in `__cause__` by hand. It works, but the cause is then a fake with no message or traceback of the real failure, and each test repeats what Python already checks.

### Optimal

Do the risky step and catch exactly its error. The unpacking of `words[0]` and `words[1]` sits in one `try` that catches `IndexError`, the lookup in one that catches `KeyError`, and `int()` in one that catches `ValueError`. Each handler uses `raise ... from e`, which sets `__cause__`. Small `try` blocks keep the order clear and never hide an unrelated bug.

## Writing The Solution

Read the input, call `fare_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) per request and the extra space is O(n).

Common mistake: raising the new error without `from e`. Python still shows the old one as context, but `__cause__` stays `None`.

**Translate an error into your own language, and use `from` to keep the original.**
