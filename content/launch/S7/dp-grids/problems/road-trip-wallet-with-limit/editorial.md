## Problem

**Find the smallest starting money that lets some route finish.**

```text
Input      Output
2 3 10     7
-2 -1 -1
9 -12 -3
```

The route through 9 always fails, because a wallet of 10 cannot cover 12 and then 3. The route right, right, down needs 7 to cover 2, 1, 1 and 3.

## Understand The Problem

- Money changes at every town, the first and last included.
- The wallet never holds more than `cap`.
- The start is from 0 to `cap`, and `-1` means no start works.

> **Note:** Earnings above the limit vanish, so a rich town cannot pay for any cost bigger than `cap` later.

## Coming Up With The Solution

### Example 1: a rich town followed by a big bill

With `cap` 10, a route of changes 30 then -12 looks safe. But after the first town she holds only 10, and 12 is too much. It fails from any start.

**Why this example?** It shows the limit can kill a route that looks very good.

### Brute force

Try every route and search its smallest start by walking it. A 300 by 300 map has far too many routes.

### Optimal

Work from the end. Let `need` be the least money on arrival at a town. After the town she must have the smaller need of the two next towns, and at the last town 0. Then `need = max(0, after - change)`. Since money above `cap` is lost, the need after a town may not exceed `cap`, else that way is closed. The need before it may not exceed `cap` either. One row of needs is enough.

## Writing The Solution

Read the input, call `startMoney`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:road-trip-wallet-with-limit-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: forgetting that a need above `cap` means impossible, and cutting it down to `cap`.

**When the question is about the least you must start with, fill the grid from the end.**
