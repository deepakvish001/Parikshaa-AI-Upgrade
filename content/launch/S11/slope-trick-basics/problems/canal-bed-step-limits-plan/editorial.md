## Problem

**Find the cheapest new bed heights under the step limits, smallest plan first.**

```text
Input     Output
4         5
5 9 4 4   5 6 6 4
1 0 -2
2 3 -1
```

The steps allowed are +1 to +2, then 0 to +3, then -2 to -1. The plan 5 6 6 4 follows all three. It changes reach 2 by 3 and reach 3 by 2, and nothing else.

## Understand The Problem

- `lo_i` and `hi_i` bound the step from reach `i` to reach `i+1`; negative means going down.
- Heights may leave the range of the old heights.
- Only one plan is accepted: the smallest one among the cheapest.

> **Note:** A plan always exists, because every window has at least one value.

## Coming Up With The Solution

### Example 1: two equal reaches with a forced step

Old heights 3 3 with a step of exactly 2. The plan is (t, t+2), costing |t-3| + |t-1|. Every t from 1 to 3 costs 2, so the smallest plan is 1 3.

**Why this example?** Many plans tie, so the tie rule decides.

### Brute force

Fill a table over all heights from the back. Heights span millions, so this is far too slow.

### Optimal

Let g_i(x) be the cheapest work for reaches i to n when h_i = x. It is convex. Taking the best next height inside [x+lo, x+hi] slides the falling corners by -hi and the rising corners by -lo; then add |x - a_i|. Two heaps with one lazy shift each do this. The smallest minimiser of g_i is the top of the left heap. Going forward, the allowed heights form a window and g_i is convex, so the best smallest choice is the stored minimiser clamped into that window.

## Writing The Solution

Read the input, call `bedPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-bed-step-limits-plan-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: building the cost from the front. Then the walk that rebuilds the plan goes backwards and gives the smallest last height, not the smallest first one.

**Build from the far end when the smallest first value is wanted.**
