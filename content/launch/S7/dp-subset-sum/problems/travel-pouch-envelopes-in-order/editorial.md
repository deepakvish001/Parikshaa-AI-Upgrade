## Problem

**Count the put and take plans that keep the pouch between 0 and `c` and end with exactly `t` rupees.**

```text
Input     Output
4 5 3     2
2 1 2 2
```

The envelopes are 2, 1, 2 and 2 with a limit of 5. Day 1 must be a put. Following both choices on later days, only two plans stay in range and end with 3.

## Understand The Problem

- Every envelope must be used, as a put or a take.
- The limits hold after every day, not only at the end.
- The answer can be huge, so it is taken modulo `1000000007`.

> **Note:** The order of the days is fixed, and it changes the answer. A formula that only looks at the set of envelopes cannot see the limits in the middle.

## Coming Up With The Solution

### Example 1: a small pouch with three days

Let the limit be 4 and the envelopes 3, 2, 1. Start: one way to hold 0. After 3, only a put works, so one way at 3. After 2, a put would give 5, so only take works: one way at 1. After 1 there is one way at 2 and one way at 0.

**Why this example?** It shows how the limit removes a branch at once.

### Brute force

Try both choices on every day. With 200 days that is 2^200 plans.

### Optimal

Two different pasts that leave the same money have the same future. So we only need, for each amount, how many pasts lead to it. Make a new row for each day. The new value at `v` is the old value at `v - x` (she put `x`) plus the old value at `v + x` (she took `x`). Ignore positions outside 0 to `c`. Take the sum modulo the given number. After the last day read position `t`.

## Writing The Solution

Read the input, call `pouchWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:travel-pouch-envelopes-in-orde-run]]

The time complexity is O(n · c) and the extra space is O(c).

Common mistake: updating the same row in place. Then one envelope is used twice. Another mistake is to check the limits only at the end.

**When the total is checked after every step, keep the total itself as the state.**
