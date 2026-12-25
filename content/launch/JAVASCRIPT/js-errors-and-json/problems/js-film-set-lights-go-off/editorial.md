## Problem

**How do you make sure the lights go off after every roll, and let overtime replace whatever happened?**

```text
Input    Output
3 10     on roll off -> print take 1
5 ok     on roll off -> retake: blur on take 2
8 blur   on roll off -> pack up
12 ok
```

Takes 1 and 2 take 5 and 8 minutes, both inside 10, so the text and the retake come through unchanged. Take 3 takes 12 minutes, so `finally` returns `pack up` and the good text is lost.

## Understand The Problem

- `finally` runs after `try` and `catch`, also when they return or throw.
- `throw e` inside `catch` sends the same error further.
- A `return` in `finally` wins over everything before it.

> **Note:** overtime can only be known after the roll, so ask for it inside `finally`.

## Coming Up With The Solution

### Example 1: a long take with no power

Let the limit be 15 and the take last 40 minutes with a power cut. `on` is recorded, then `roll`, which throws. The `catch` sees the name `PowerCut` and throws it again. Before the error leaves, `finally` runs: `off` is recorded, `overtime()` is true and `finally` returns `pack up`. The caller receives a normal text and no error at all.

**Why this example?** the return in `finally` threw away an error that was already on its way out.

### Brute force

Keep the result and the error in two variables, switch the lights off after the `try` block, then write `if` lines that decide whether to return or to throw. It works, but the clean-up is easy to skip when a new early return is added.

### Optimal

Return straight from `try` and from `catch`, and rethrow the one error you must not handle. Put `lightsOff` in `finally`, so no path can avoid it. After it, return `pack up` only when `overtime()` is true. When it is false, `finally` ends without a return and the earlier decision stands.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing a `return` in `finally` for every case, which silently kills errors and earlier results.

**Clean up in `finally`, and return from it only when you truly mean to overrule.**
