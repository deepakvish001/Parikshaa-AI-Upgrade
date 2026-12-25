## Problem

**How do you hold a platform for a block and always give it back?**

```text
Input            Output
2 2              in 1 A1, busy 1, in 2 B2, busy 2, out 2 B2, out 1 A1, done | - -
- -              in 1 C3, busy 1, out 1 C3, failed | - -
2 1 A1 2 B2 ok
1 1 C3 fail
```

The first request enters platform `1`, then `2`, and leaves them in the opposite order. In the second the work raises inside the block; the platform is freed first and only then does the program record `failed`.

## Understand The Problem

- A refused train changes nothing, but the blocks already open still close.
- The value after `as` counts every occupied platform, morning trains too.

> **Note:** the exception must travel on, so do not catch it.

## Coming Up With The Solution

### Example 1: one train and a failing job

Take three free platforms and `occupy(board, 3, "Z9", log)`. Entering runs the generator up to `yield`: the platform is free, so `Z9` is placed, `in 3 Z9` is logged and `1` is handed to the block. The block raises. The error appears at the `yield` line, `finally` frees platform `3` and logs `out 3 Z9`, and the error goes on to the program.

**Why this example?** the release happens although the line after the work is never reached.

### Brute force

Remember which platforms the request took and free them by hand after a normal end and again in every `except`. One forgotten path leaves a platform blocked for good.

### Optimal

`@contextmanager` splits a generator at its single `yield`: what is before runs on entry, what is after runs on exit. When the block raises, Python throws that exception into the generator at the `yield`. So wrap the `yield` in `try` and put the release in `finally`. Check for a busy platform before the `try`, because nothing was taken yet.

## Writing The Solution

Read the input, call `occupy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n * k) and the extra space is O(n + k).

Common mistake: writing the cleanup straight after `yield`, or starting the `try` so early that a refusal frees another train's platform.

**Take, then `try: yield`, then give back in `finally`.**
