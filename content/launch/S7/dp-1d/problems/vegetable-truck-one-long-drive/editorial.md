## Problem

**Reach stop n with drives of up to k stops and at most one drive of up to m, paying the least fees at open stops.**

```text
Input           Output
6 2 4           9
3 9 4 -1 -1 2
```

Stops 4 and 5 are closed. Stops 1 and 3 cost 3 + 4, and the long drive passes the closed pair to stop 6 for 2 more, so 9.

## Understand The Problem

- A normal drive covers 1 to `k` stops.
- One drive in the whole trip may cover up to `m`.
- A stop with `-1` cannot be used.

> **Note:** The long drive is optional, so compare both values at stop n.

## Coming Up With The Solution

### Example 1: a closed stretch and a cheap market

Take k 1, m 3 and fees 2, -1, -1, 5. Stop 1 costs 2 without the long drive. Stop 4 needs a drive of 3 from stop 1, using it: 2 + 5 = 7.

**Why this example?** It shows that the used value can only come from an unused stop through the long window.

### Brute force

Try every drive from every stop and track whether the long one was used. The routes grow exponentially.

### Optimal

Keep `free[i]` and `used[i]`. `free[i]` is the fee plus the smallest `free` in the last `k` stops. `used[i]` is the fee plus the smaller of the smallest `used` in the last `k` and the smallest `free` in the last `m`. Windows can be huge, so keep each minimum in a queue of indexes with rising values: drop bigger values at the back and old indexes at the front. Every index enters and leaves once.

## Writing The Solution

Read the input, call `cheapestDrive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vegetable-truck-one-long-drive-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the long window from the used values, which gives the long drive many times.

**One-time powers add a flag to the state, and big windows ask for a queue of minimums.**
