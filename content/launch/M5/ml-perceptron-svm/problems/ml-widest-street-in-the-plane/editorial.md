## Problem

**Find the widest empty straight lane between two crowds of points, and count the points on its edges.**

```text
Input   Output
1       3.000000000 -1.000000000 0.000000000 -1.500000000 3
3 3
0 0
0 4
-1 2
3 1
5 5
6 0
```

The nearest two stalls are 3.16 apart, but the side at x = 0 allows only 3, and that is the true width.

## Understand The Problem

- The width is the distance between the two edges, not from the middle line to one of them.
- Two crowds that only touch leave no lane.
- Stalls between two corners of a side touch the edge too.

> **Note:** The stalls that touch are the support vectors of this rule. Move any other stall a little and the lane stays.

## Coming Up With The Solution

### Example 1: a corner against a slanted side

Tea stalls (0, 2) and (2, 0), toy stall (3, 3). The side is $x + y = 2$, and the toy stall has $x + y = 6$. The gap is 4 in steps of $\sqrt{2}$, so the width is 2.828 and $c$ is $-2.828$ with $a = b = -0.707$.

**Why this example?** The nearest tea stall is 3.162 away, so points alone give a wrong width here.

### Brute force

Try all directions between pairs and project all stalls each time. Even 200 stalls need about 6 million projections.

### Optimal

Sort and build the two hulls with whole-number cross products. For each corner of one and each side of the other, cut the foot point to the side and take the distance; do it both ways. The smallest link gives a direction in whole numbers: the difference of two corners, or the side turned by 90 degrees. Project all stalls on it. If the smallest tea value is not above the largest toy value, there is no lane. Equal projections are counted exactly.

## Writing The Solution

Read the input, call `widest_lane`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + h₁ · h₂) and the extra space is O(n + h₁ · h₂).

Common mistake: Counting with decimal distances. Rounding drops some stalls on a slanted edge; whole-number projections do not.

**The widest street stands across the shortest bridge.**
