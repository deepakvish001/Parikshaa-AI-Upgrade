## Problem

**Find the cheapest unbroken stretch of stalls in which the buying list can be followed in order.**

```text
Input       Output
abxab       4 4
ab
5 9 1 2 2
```

The row is abxab and the list is ab. Stalls 1 and 2 cost 5 + 9 = 14. Stalls 4 and 5 cost 2 + 2 = 4. No other stretch is cheaper, so we print 4 and position 4.

## Understand The Problem

- The stretch is unbroken, and you pay for every stall in it.
- The items of the list must be found in order, but not side by side.
- The shortest stretch need not be the cheapest one.

> **Note:** Because every rent is positive, a stretch never gets cheaper by growing.

## Coming Up With The Solution

### Example 1: longer but cheaper

Take the row `pqppppq`, the list `pq` and rents 90, 90, 1, 1, 1, 1, 1. The first two stalls form a short stretch of rent 180. Stalls 6 and 7 cost 2. Stalls 3 to 7 cost 5, which is also far below 180. So length tells us nothing about price.

**Why this example?** It breaks the habit of looking only for the shortest window.

### Brute force

Start at every stall and walk until the list is complete. With 100000 stalls this can take billions of steps.

### Optimal

For a fixed last stall, the best first stall is the latest one, since extra stalls only add rent. Keep `start[j]`, the latest start from which the first `j` items can be bought so far. At stall `i`, set `start[0] = i`, then for every `j` from long to short with a matching letter copy `start[j-1]` into `start[j]`. When `start[m]` exists and the stall sells the last item, price the stretch with prefix sums.

## Writing The Solution

Read the input, call `cheapestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-shelf-stretch-for-lis-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: updating from short to long, which lets one stall buy two items.

**With positive prices, keep the latest start for each prefix.**
