## Problem

**Turn sales into seats by rank, and seat new shops on the ladder of the old ones.**

```text
Input            Output
1                0.750000 0.000000 0.375000 0.375000 1.000000
5 4              0.562500 0.375000 0.000000 1.000000
40 10 20 20 60
30 20 5 90
```

Sorted, the old sales are 10, 20, 20, 40 and 60. The two 20s share place 1.5, which is seat 0.375, and 30 lies halfway to the seat 0.75 of 40.

## Understand The Problem

- Places start at 0, so the seat of a lone lowest shop is exactly 0.
- New shops never change `n`, the places or each other.
- Outside the old range the seat is 0 or 1, even if the end shops sit elsewhere.

> **Note:** One shop with giant sales takes one seat like any other. That is why ranks are safe when a column has wild values.

## Coming Up With The Solution

### Example 1: four stalls at a fair

Old sales 8, 2, 8 and 5. Places: 2 has 0, 5 has 1, both 8s have 2.5. Seats: 0, 0.3333 and 0.8333. A new stall with 6 is a third of the way from 5 to 8, so its seat is 0.5. One with 9 gets 1.

**Why this example?** The top is shared, so the highest old seat is below 1 while a better new stall still gets 1.

### Brute force

For each shop walk over all old shops to count the smaller and equal ones. With 40,000 old and 40,000 new shops that is over 3 billion steps.

### Optimal

Keep each different old value once, sorted, with its count. The running sum of the counts before it is the first place of its group, and half of the count minus one leads to the average. The way back from `np.unique` gives each old shop its seat. The same sorted points are the ladder: `np.interp` finds both neighbours and the value between them.

## Writing The Solution

Read the input, call `give_seats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m log n) and the extra space is O(n + m).

Common mistake: Forgetting the two ends. `np.interp` repeats the last seat outside the range unless you say what you want there.

**Learn a short sorted table from the old rows, then only look new values up in it.**
