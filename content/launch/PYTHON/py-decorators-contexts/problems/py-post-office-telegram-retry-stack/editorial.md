## Problem

**Which decorator with arguments tries a failing call again, only for chosen errors and only a few times?**

```text
Input            Output
1                1 send ok Agra:w1 3
1                1 send ok Agra:w2 4
3 busy           Send one telegram.
3 busy busy ok
2 Agra
```

With 3 tries and two busy signals, the third try succeeds, so the first line shows 3 tries. The next call needs one more.

## Understand The Problem

- `times` counts all tries, not the retries after the first.
- With stacked layers, one try of an outer layer is a whole run of the layer below, with fresh tries.

> **Note:** an error a layer does not match goes through it, but a layer above may still catch it.

## Coming Up With The Solution

### Example 1: two layers in a row

Outer `retry(2, on=LineDown)`, inner `retry(2, on=LineBusy)`, script `down ok`. The first try raises `LineDown`. The inner layer does not match it, so it passes out at once. The outer layer matches and runs the inner layer again; that try succeeds after 2 real tries.

**Why this example?** which layer retries depends on the error, not on who is closer.

### Brute force

A recursive function over the list of layers can do the same without decorators. It is fine for one program, but every function that must be retried would need that machinery again.

### Optimal

`retry(times, on)` only stores its arguments and returns `decorate`. `decorate(func)` returns the wrapper, marked with `functools.wraps`. The wrapper loops `times` times: `return func(...)` on success, and `except on` either tries again or, on the last try, uses a bare `raise` so the same error goes on. The loop variable is local, so each call starts fresh.

## Writing The Solution

Read the input, call `retry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total tries) and the extra space is O(n).

Common mistake: keeping the counter in `decorate`, where it is shared by all calls.

**What belongs to one call goes inside the wrapper.**
