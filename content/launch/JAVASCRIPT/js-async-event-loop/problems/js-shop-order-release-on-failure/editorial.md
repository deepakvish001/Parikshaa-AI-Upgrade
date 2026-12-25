## Problem

**How do you leave the shelf untouched when an order fails halfway?**

```text
Input             Output
2 2               held pen
pen 2             held pen
cap 0             no cap
0 3 pen pen cap   released pen
0 1 pen           released pen
                  result: failed: out of cap
                  held pen
                  paid 1
                  result: ok
                  stock: 1 0
```

Two pens are held, the cap is missing, so the `catch` releases the two pens. The second order finds them again and pays for one.

## Understand The Problem

- A rejected `hold` means nothing was held by that call.
- The payment comes only after all holds.
- The stock line shows whether every failed order gave its pieces back.

> **Note:** the same name may be held several times, and each piece is released once.

## Coming Up With The Solution

### Example 1: a card that fails

Hold `rice`, then `dal`: the list is rice, dal. `pay` rejects, so control jumps to `catch`. Pop `dal` and await its release, then pop `rice` and await that. Only now return `failed: card declined`.

**Why this example?** it shows that the payment failure and a hold failure share one way out.

### Brute force

Write a `try` around each hold and another around `pay`, copying the release loop into every `catch`. It works, but each copy is one more place to forget a line.

### Optimal

One `try` covers the loop and the payment. Push a name into `held` only after its `await` returns, so a failed hold is never in the list. In `catch`, pop the list and await each release, which gives latest-first order. Return the message from there; then the function never rejects.

## Writing The Solution

Read the input, call `placeOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: writing `return shop.pay(...)` without `await`; the function leaves the `try` before the promise fails, so `catch` never runs.

**Inside `try`, a promise that is not awaited is a promise that is not guarded.**
