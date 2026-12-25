## Problem

**Count pairs of harbours whose distance is at most both of their radio reaches.**

```text
Input     Output
4         3
5 2 9 1
1 2 2
2 3 3
2 4 1
```

With reaches 5, 2, 9, 1 the pairs (1,2), (1,3) and (2,4) are within both reaches. Harbour 4 reaches only 1, so it talks just with its neighbour 2.

## Understand The Problem

- The condition is the same as distance at most the smaller reach.
- The distance is measured along channels, adding their lengths.
- A reach of 0 talks with nobody, since other harbours are at least 1 away.

> **Note:** Both ends must agree, so one strong radio is not enough.

## Coming Up With The Solution

### Example 1: one centre with two branches

Take a centre harbour c with reach 4 and two neighbours x and y, each 2 away, with reaches 4 and 3. Spare reaches are a = 2 for x and 1 for y. Pair x and y needs distance 2 at most a of the other: 2 is more than 1, so they do not talk. Both talk with c. The answer is 2.

**Why this example?** It shows that each side brings its own condition through the centre.

### Brute force

From every harbour search the tree and test each other harbour. With 30000 harbours this is 450 million pairs.

### Optimal

Take a centroid. For a harbour at distance d with reach r let `a = r - d`; drop it if a is negative. Two harbours in different branches talk when `d_j ≤ a_i` and `d_i ≤ a_j`. Count such pairs among all points of the component: walk the points by increasing a, insert every point whose d is at most that a, and ask a Fenwick tree how many inserted points have spare reach at least d. Remove the self matches and halve. Then subtract the same count inside each branch, and continue in the branches. The centroid itself is the point (0, r).

## Writing The Solution

Read the input, call `talkingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-way-radio-harbour-pairs-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: forgetting to subtract same-branch pairs, or using only one of the two conditions.

**A limit from both ends becomes a two-dimensional count at each centroid.**
