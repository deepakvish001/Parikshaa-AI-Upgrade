## Problem

**Find the route whose hottest block is as cool as possible and report that temperature.**

```text
Input      Output
2 3        34
30 31 50
35 34 32
```

Three routes exist. Their hottest blocks are 50, 35 and 34, so the best is 34.

## Understand The Problem

- Only the highest temperature of a route counts.
- Moves are right and down only.
- The start block counts too.

> **Note:** The route with the smallest total can have a very hot block, so sums mislead here.

## Coming Up With The Solution

### Example 1: a cheap sum that hides a peak

Take rows `4 9` and `6 5`. Right then down meets 4, 9, 5 with peak 9. Down then right meets 4, 6, 5 with peak 6. The table gives 4, then 9 and 6, and at the end max(5, min(9, 6)) = 6.

**Why this example?** It shows the min over the two ways and then the max with the block itself.

### Brute force

Walk every route and remember its hottest block. With 300 rows and columns there are more than 10 to the power 170 routes.

### Optimal

A route to a block comes from above or from the left. Take the one with the smaller peak, then raise it to the block's own temperature if that is larger: `peak = max(temp, min(up, left))`. One array of a row is enough.

## Writing The Solution

Read the input, call `coolestPeak`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cake-delivery-lowest-hottest-l-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: choosing the cooler next block at every step.

**A path DP can combine values with max as well as with plus.**
