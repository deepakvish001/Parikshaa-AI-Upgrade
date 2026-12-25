## Problem

**Delete one inner pole so that the area under the upper hull is as small as possible.**

```text
Input   Output
5       4 86
0 2
3 8
5 5
8 8
10 0
```

Poles 2 and 4 are the bends. Deleting pole 4 leaves twice the area 86, less than 96 for pole 2.

## Understand The Problem

- The roof is the upper convex hull of the pole tops.
- A pole that is not a bend does not hold the roof, so removing it changes nothing.
- Twice the area of one straight piece is its width times the sum of its two end heights.

> **Note:** All numbers stay whole: the largest answer is about `2·10^15`, which needs a 64-bit type.

## Coming Up With The Solution

### Example 1: a pole hiding under the peak

Take tops (0,0), (5,100), (6,70), (10,0). The roof is 0, 100, 0, because (6,70) lies under the line from (5,100) to the end. Remove the pole at 5: the line from (0,0) to (10,0) is below (6,70), so the new roof bends there. Its twice area is 6·70 + 4·70 = 700, not 0.

**Why this example?** The neighbours of the removed bend cannot simply be joined.

### Brute force

Delete each inner pole and build the whole roof again. That is n hulls of n points, about 2.5 billion steps.

### Optimal

Build the upper hull once with a stack. Removing a corner keeps the corner before it and the corner after it on the roof, so only that stretch changes. Run the same stack over the poles of that stretch, without the removed one. A pole lies inside at most two such stretches, so all rebuilds together are linear. All poles that are not corners give the old area, and only the smallest of them needs to be kept as a candidate.

## Writing The Solution

Read the input, call `removePole`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rally-canopy-remove-one-pole-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining the two neighbouring corners with a straight line. A pole under them may now stick out and hold the roof.

**A deletion on a hull is a local repair, and local repairs add up to linear work.**
