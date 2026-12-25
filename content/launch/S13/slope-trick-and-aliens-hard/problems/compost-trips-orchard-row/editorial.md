## Problem

**For every k, find the least loss when at most k trips each add one basket to an unbroken stretch of trees.**

```text
Input         Output
6 4           32
0 3 3 4 1 0   19
4 1 6 6 2 3   6
1 2 3 5       0
```

The gains of the four heights are 15, 13, 13 and 6. The loss starts at 47, so 1, 2, 3 and 5 trips leave 32, 19, 6 and 0.

## Understand The Problem

- A plan is a list of heights `x[i]`; it needs one trip for every step up.
- The trips needed by a plan are the numbers of separate stretches at height 1, at height 2, and so on, added up.
- An extra basket on a cheap tree can save a trip.

> **Note:** The best sets of two heights can always be chosen one inside the other, because a tree that is good at a height is also good at every lower height.

## Coming Up With The Solution

### Example 1: a cheap gap

Needs 1, 0, 1 with weights 5, 2, 5. Two stretches gain 5 + 5 = 10. To give up one stretch, drop a side (lose 5) or fill the gap (lose 2). So one stretch gains 8, and the gains are 8 and 2.

**Why this example?** The first gain is a merged run, not one of the runs we began with.

### Brute force

A table over trees, baskets and trips. With lakhs of trips and 20000 trees this is far too slow.

### Optimal

Fix a height. Trees with enough need are `+w`, others `-w`; join equal signs into runs. Begin with all positive runs and repeatedly remove the run of smallest size: a positive run is dropped, an inner gap is filled, and its neighbours merge. The losses only grow, so read backwards they are falling gains. Trips move freely between heights, so sort all gains together. The answer for k is the start loss minus the k largest gains.

## Writing The Solution

Read the input, call `leastLosses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:compost-trips-orchard-row-run]]

The time complexity is O(n · H · log(n · H) + q) and the extra space is O(n · H).

Common mistake: letting the gap beside a dropped end run stay in the heap. Filling it joins nothing.

**Split by height, make each part concave, then one sort answers every k.**
