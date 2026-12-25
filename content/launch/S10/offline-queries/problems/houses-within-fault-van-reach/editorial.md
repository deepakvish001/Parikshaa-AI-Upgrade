## Problem

**Count houses within street distance d of the van.**

```text
Input   Output
4 2     3
1 1     1
3 1
2 4
6 6
2 2 2
6 5 1
```

From (2, 2) with d = 2 the houses (1, 1), (3, 1) and (2, 4) are each 2 away, and (6, 6) is 8 away.

## Understand The Problem

- Distance is along streets, not a straight line.
- Houses on the same crossing count separately.
- d can be 0.

> **Note:** The set of reachable points is a diamond. Diamonds are awkward for trees; squares with straight sides are not.

## Coming Up With The Solution

### Example 1: turning the diamond

Take the van at (3, 3) with d = 2, so U = 6 and V = 0. House (5, 3) has u = 8, v = 2: both within 2 of U and V. House (4, 5) has u = 9, v = -1: u is 3 away, so it is out, and indeed 1 + 2 = 3 > 2.

**Why this example?** It shows that the two conditions together say the same as the sum of distances.

### Brute force

Measure every house for every question: about 480 million checks.

### Optimal

A house has |dx| + |dy| <= d exactly when |u - U| <= d and |v - V| <= d. So count houses in a rectangle of (u, v). Its count is the number with u <= U + d minus the number with u <= U - d - 1, both with v in range. Sort these two events per question together with the houses by u. A Fenwick tree over the sorted v values holds the houses passed so far.

## Writing The Solution

Read the input, call `reachable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:houses-within-fault-van-reach-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: subtracting up to U - d, which throws away one side of the square.

**Rotating by 45 degrees turns Manhattan distance into two independent ranges.**
