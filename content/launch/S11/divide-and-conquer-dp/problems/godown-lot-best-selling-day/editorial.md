## Problem

**For every arrival day, find the earliest selling day with the largest price minus total rent.**

```text
Input           Output
5               2 2 4 4 5
10 15 16 19 9
2 3 4 9
```

The lot of day 1 does best on day 2 with 13. The lot of day 3 does best on day 4, where 19 minus 2 is 17.

## Understand The Problem

- `price[j]` is what one lot sells for on day `j`.
- `fee[d]` is the rent of the d-th night of a lot, not of calendar day `d`.
- A lot may be sold on the day it arrives, with no rent.

> **Note:** The night fees never decrease. That single promise is what makes a fast method possible.

## Coming Up With The Solution

### Example 1: one high day far ahead

Take prices 3, 4, 20 with fees 1 and 2. The first lot earns 3, 3 and 17, so it waits for day 3. Then the second lot cannot prefer an earlier day than that: it earns 4 and 19.

**Why this example?** It shows the best day of an older lot and of a newer lot moving in the same direction.

### Brute force

Try every selling day for every lot. With 50000 days this is about 1.25 billion checks.

### Optimal

Let `R(d)` be the rent of `d` nights. Take an older lot `a` and a newer lot `b`, and selling days `x < y`. Waiting from `x` to `y` costs the older lot at least as much as the newer one, because its nights are later and dearer. So if the older lot still gains by waiting, the newer lot gains too. The earliest best day therefore never moves back. Solve the middle lot by trying its whole allowed range. Lots on the left search only up to its day, lots on the right only from it. Each level of this splitting does about `n` checks.

## Writing The Solution

Read the input, call `bestDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:godown-lot-best-selling-day-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Stopping at the first day where the value drops. Prices can rise again, so the values have several peaks.

**Rising rent keeps the best selling day moving forward.**
