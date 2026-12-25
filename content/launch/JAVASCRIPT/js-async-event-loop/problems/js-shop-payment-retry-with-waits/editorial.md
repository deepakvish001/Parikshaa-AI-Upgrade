## Problem

**How do you call a failing task again with growing pauses and stop at the right moment?**

```text
Input        Output
2            try 1
4 100 FTOF   sleep 100
3 5 FXO      woke
             try 2
             sleep 200
             woke
             try 3
             ok: paid 3
             try 1
             sleep 5
             woke
             try 2
             failed: error 2
```

Payment one: attempt 1 rejects, pause 100; attempt 2 throws, pause 200; attempt 3 succeeds. Payment two stops at its fatal second error.

## Understand The Problem

- A rejection and an immediate throw are both failures.
- There are at most `tries` calls and `tries - 1` pauses.
- `woke` must come before the next `try`.

> **Note:** the error you reject with is the one of the last call, not the first.

## Coming Up With The Solution

### Example 1: three tries with base 10

With codes `FFF` and base 10: attempt 1 fails, sleep 10. Attempt 2 fails, sleep 20. Attempt 3 fails, and it is the last, so throw `error 3` without sleeping.

**Why this example?** it shows the doubling and the missing last pause together.

### Brute force

Write a recursive `retry` that calls itself with `tries - 1` and `2 * base`. It is correct if each call awaits the task, but the attempt limit and the pause are spread over several calls and are harder to check.

### Optimal

Loop over attempt numbers. Inside `try`, write `return await task()`: the `await` keeps a rejection inside the block, and a direct throw lands there anyway. In `catch`, rethrow for a fatal error or the last attempt. Otherwise await `sleep(base * 2 ** (attempt - 1))` and let the loop go round.

## Writing The Solution

Read the input, call `retry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries) and the extra space is O(1).

Common mistake: writing `return task()`; the first rejection goes straight to the caller.

**To catch a failure you must be there when it happens, so await inside the try.**
