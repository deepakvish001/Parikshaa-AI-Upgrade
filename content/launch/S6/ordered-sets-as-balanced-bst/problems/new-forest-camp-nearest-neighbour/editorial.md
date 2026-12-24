## Problem

**For each new camp, find the distance to the closest camp that already exists.**

```text
Input            Output
5                -1 40 30 5 1
50 10 80 45 79
```

The camp at 45 arrives when 10, 50 and 80 exist. Behind it is 10, at distance 35, and ahead is 50, at distance 5. The answer is 5.

## Understand The Problem

- Camps only join, they never leave.
- Only earlier camps count, so later ones must not change an answer.
- The first camp answers `-1`.

> **Note:** Sorting all points at once is not enough, because it mixes later camps with earlier ones.

## Coming Up With The Solution

### Example 1: camps on both sides

Take camps 20, 90, 30. The first prints -1. The second is 70 from 20. For 30, the set holds 20 and 90: behind gives 10 and ahead gives 60, so it prints 10. Then 30 joins the set.

**Why this example?** The nearest camp of the third one is not the camp set up just before it, which shows why the whole set is needed.

### Brute force

Compare every new camp with all the earlier ones. For 100000 camps this is about 5 billion comparisons, far too slow.

### Optimal

In sorted order, anything further back than the predecessor is even further away, and the same holds ahead of the successor. So two elements are enough. Find the first element not below the new point, look at it and at the one before it, take the smaller gap, and insert. Each camp costs O(log n).

## Writing The Solution

Read the input, call `nearestCamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:new-forest-camp-nearest-neighb-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: stepping back from the first element of the set, or reading the element at the end. Check both sides exist first.

**In an ordered set the nearest value is always right next door.**
