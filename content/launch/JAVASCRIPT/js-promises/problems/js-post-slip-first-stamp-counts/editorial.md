## Problem

**How do we build a promise we can decide from outside, and report which calls counted?**

```text
Input     Output
1 1 3     true 1=ok:5
yes 1 5   false
yes 1 9   kept
ask 1
```

Slip 1 is fulfilled by the first `resolve(5)`. The second call finds the state no longer `empty`, so it returns `false` and nothing changes.

## Understand The Problem

- `wait` hands a promise to `resolve`, not a number.
- A slip is printed only on the command during which it settles.

> **Note:** deciding and settling are two different moments.

## Coming Up With The Solution

### Example 1: a follow and a late refusal

Slip 2 is told to wait for office 3. The call returns `true` and the state is `waiting`. A `reject(9)` now returns `false`. Later office 3 is broken with 4, and slip 2 ends as `returned` with 4.

**Why this example?** the refusal comes before any answer, yet it is already too late.

### Brute force

Subscribe to the office's promise yourself and settle the slip when it answers. The slip still looks open in between, so a direct call slips in and wins.

### Optimal

Keep the two functions that `new Promise` hands out. Keep a state of your own that leaves `empty` as soon as a call is accepted, and check it first in both `resolve` and `reject`. Pass a promise straight to the native resolve function, which follows it by itself. Watch it only to change `waiting` into `kept` or `returned`.

## Writing The Solution

Read the input, call `makeSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(d).

Common mistake: flipping the flag when the value arrives, which calls a waiting slip still open.

**A promise is decided at the first call, even if it settles much later.**
