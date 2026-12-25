## Problem

**Find the smallest time in which at most s robots, resting between blocks, pack m parcels.**

```text
Input    Output
3 2 10   15
2 3 5
3 10 1
4 2 1
```

At 15 minutes the two best counts are 5 and 5, which is 10. At 14 they are 4 and 4.

## Understand The Problem

- Every chosen robot works on its own, so their counts add up.
- A battery change matters only if more work follows.
- The set of robots is fixed for the whole run.

> **Note:** Which robots are best depends on the time, so choose them inside the check.

## Coming Up With The Solution

### Example 1: a quick robot with a long battery change

Robot P needs 1 minute a parcel and rests 10 after every 2. Robot Q needs 3 minutes and never rests. In 6 minutes P packs 2 and Q packs 2. In 24 minutes P packs 4 and Q packs 8.

**Why this example?** It shows that the fastest robot is not the best one for every time.

### Brute force

Move the clock minute by minute and recount. The answer can be about 2·10^15 minutes, so this never ends.

### Optimal

More time never packs fewer parcels, so binary search on the time. For T, a block of k parcels plus one change takes k·a + r minutes; add the whole blocks and at most k parcels of the last part. No robot needs to count more than m, so cut each count at m; without this the sum of many huge counts overflows 64 bits. Take the s largest counts. The first robot alone gives a safe upper bound.

## Writing The Solution

Read the input, call `fastestFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:packing-robots-battery-swap-po-run]]

The time complexity is O(n log n · log T) and the extra space is O(n).

Common mistake: choosing the s robots by speed before the search.

**When the answer is a time and more time only helps, search the time and pick the helpers inside the check.**
