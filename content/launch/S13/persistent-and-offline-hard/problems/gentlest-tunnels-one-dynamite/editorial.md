## Problem

**For each asked cave, find the `k`-th number of the best sorted list that a route with at most one blasted tunnel can have.**

```text
Input   Output
6 6 5   4
1 2 4   4
1 3 7   3
2 4 6   0
3 4 5   -1
4 5 3
3 5 8
4 1
5 1
5 2
5 3
6 1
```

Over cave 2 the tunnels 4 and 6 lead to cave 4. With the 6 blasted, the list is 4. Tunnel 3 leads on to cave 5, so its list is 4, 3 and has no third number.

## Understand The Problem

- The list is compared from the hardest number on.
- A list that ends first is better, like a word that ends first in a dictionary.
- The dynamite is free, so the robot always uses it if it takes a tunnel.

> **Note:** The best route with dynamite need not be the best route without it.

## Coming Up With The Solution

### Example 1: dynamite changes the way

Two routes lead to a cave: tunnels 5, 5 and tunnels 9, 1. Without dynamite 5, 5 is better. With it the lists become 5 and 1, so the second route wins.

**Why this example?** Blasting the hardest tunnel of the best plain route gives 5, not 1.

### Brute force

Try all routes; there can be exponentially many. Even one sorted list for each cave needs up to 30000 numbers, so copying lists costs about 10^9 steps and the memory too.

### Optimal

Put the same number into two lists: the better one stays better. So a best list comes from a best list of the cave before. Keep two per cave: no blast yet, and at most one blast. A list is a tree of counts over the sorted hardness values, and a new list copies only one path of about 16 nodes. Each value gets a random fingerprint, and a node holds the sum below it. To compare, go to the harder half if its sums differ, else to the softer half. At the last value the smaller count is better. The `k`-th number is found by counts from the hard side.

## Writing The Solution

Read the input, call `kthHardest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gentlest-tunnels-one-dynamite-run]]

The time complexity is O((m + q) log m) and the extra space is O(m log m).

Common mistake: using only one state and blasting at the end.

**If insertion keeps the order, whole lists can be DP values, and versions make them cheap.**
