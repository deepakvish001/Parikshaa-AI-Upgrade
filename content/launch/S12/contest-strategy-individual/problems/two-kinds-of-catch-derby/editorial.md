## Problem

**Land the most fish, and then keep the penalty lowest.**

```text
Input      Output
5 13 3 5   3 84
1 2
2 0
1 5
2 1
1 9
```

Three fish fit; one small and two big ones cost 24 minutes and 60 for slips.

## Understand The Problem

- `slips` add 20 each but take no time.
- The count is compared before the penalty.
- Landing small fish first keeps the landing minutes low.

> **Note:** A big fish with no slips can be better than a small one with many.

## Coming Up With The Solution

### Example 1: a slippery small fish

Take T = 7, a = 2, b = 5, small fish with 0 and 9 slips and one big fish with 0 slips. Two fish fit. Both small: 2 + 4 + 180 = 186. One small and the big one: 2 + 7 = 9.

**Why this example?** It shows that the fastest set is not the cheapest set.

### Brute force

Try every pair of counts and simulate the plan. With 50000 fish there are hundreds of millions of pairs.

### Optimal

Within one kind all fish take the same time, so take those with the fewest slips. Small before big gives the smallest sum of landing minutes. Try every number i of small fish; the number of big ones is as many as fit. The landing minutes are `a·i(i+1)/2 + j·i·a + b·j(j+1)/2`, and prefix sums give the slips.

## Writing The Solution

Read the input, call `derbyPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-kinds-of-catch-derby-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking all the small fish first because they are faster. That is right only for the count, not for the penalty.

**When there are only two lengths, loop over how many of one you take.**
