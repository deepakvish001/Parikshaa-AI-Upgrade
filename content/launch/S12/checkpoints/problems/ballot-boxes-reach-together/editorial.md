## Problem

**Make every booth's box arrive at the same minute, with the fewest added minutes.**

```text
Input    Output
4        3
1 5 0
1 1 0
3 1 10
```

The path through place 2 takes 5 minutes. The path through 3 and 4 takes 2, and the road of place 3 cannot be slowed, so 3 minutes go on the road of place 4.

## Understand The Problem

- Added minutes are counted per road, not per box.
- A minute added high in the tree delays many booths at once.
- The cap `c` can make the task impossible.

> **Note:** Measure time from the booths: a place is ready at minute `x` if every booth below it is exactly `x` minutes away.

## Coming Up With The Solution

### Example 1: a junction that must wait for its parent

The office has a booth 9 minutes away and a junction on a road of 2 minutes with cap 1. The junction has two booths, each 1 minute away, on roads with large caps. It must be ready at 6 or later, so both booth roads get 5 minutes and the upper road 1. The total is 11.

**Why this example?** The junction's own earliest minute is 1, yet it must pick 6. A solution that never raises a child answers -1.

### Brute force

Try every number of added minutes on every road. The choices multiply road by road, so it works only for a handful of roads.

### Optimal

For each place keep `[low, high]`, the common minutes possible. A booth has `[0, 0]`. A junction takes `low = max(low child + t)` and `high = min(high child + t + c)`; if `low > high`, answer -1. Then go down: the office takes its `low`. A child takes `max(low, parent - t - c)`: waiting higher up is shared by more booths, so a child waits only when the road above cannot cover the rest.

## Writing The Solution

Read the input, call `extraMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ballot-boxes-reach-together-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: fixing every child at its own earliest minute and then checking the cap on the road above.

**Compute what is possible bottom up, then choose top down and push delay towards the root.**
