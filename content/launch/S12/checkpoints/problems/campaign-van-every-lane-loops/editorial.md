## Problem

**Find the shortest walk, with any start and end, that covers every lane of a town whose loops share no lane.**

```text
Input    Output
6 6      49
1 2 3
2 3 4
3 4 2
4 1 6
3 5 20
1 6 7
```

Crossings 1, 3, 5 and 6 are odd. With ends at 5 and 6, only 1 and 3 must be fixed, by doubling the path of length 7 between them.

## Understand The Problem

- Every lane is driven once or, at best, twice.
- The doubled lanes change which crossings are odd.
- A walk can have two odd crossings (its ends) or none.

> **Note:** This is not a closed tour: the two ends may be anywhere, and choosing them is part of the problem.

## Coming Up With The Solution

### Example 1: a square with two tails

A square with all sides 2 and one tail of length 5 at two opposite corners. The corners are odd, and so are the tail tips. Start and end at the tips. Between those two corners, two sides of the square are driven again, adding 4.

**Why this example?** The loop offers two paths between the corners, and the walk takes only one of them again.

### Brute force

Search over (crossing, set of lanes driven). This is exponential and works only for about 12 lanes.

### Optimal

A walk exists with given doubled lanes exactly when only its two ends have odd degree. Take a DFS tree. On a bridge, the lane is doubled exactly when the number of bad crossings below it is odd, and that depends only on the degrees and on how many ends are below (0, 1, 2). On a loop, choose whether the first lane is doubled; each next one then follows from the crossing in between. So run a DP along the loop with state (ends used, current bit), and merge the result into the top crossing. At the root take 2 ends.

## Writing The Solution

Read the input, call `shortestRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:campaign-van-every-lane-loops-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: looking only at one of the two parity choices of a loop, or forbidding both ends in the same branch.

**On a cactus, every loop is just one free bit.**
