## Problem

**Find the house with the smallest total walk for the three sisters.**

```text
Input            Output
7                2 5
1 2 3 4 5 -1 6
4 5 6
```

In sample 1 the pair 4 and 5 meets at house 2, and both other pairs meet at house 1. House 2 is deeper. The walks are 1, 1 and 3 lanes, 5 in all.

## Understand The Problem

- Any house may be chosen, not only an elder of all.
- The total counts every sister's lanes.
- The three ways between the sisters all pass through one house.

> **Note:** Two of the three pairs always meet at the same house. The third pair meets there too or lower, and the lower one is the answer.

## Coming Up With The Solution

### Example 1: two close, one far

Take `1 2 3 4 5 6 7` with houses 4, 6 and 7. Pair 4 and 6 meets at 1, pair 6 and 7 at 3, pair 4 and 7 at 1. The deepest is 3. The walks are 3, 1 and 1, total 5. At house 1 it would be 6.

**Why this example?** The answer is not the common elder of all three.

### Brute force

Try each house and measure three walks from scratch. About 10^8 steps on a long line.

### Optimal

A house on all three ways between the sisters cannot be improved: moving away from it helps at most one sister and hurts two. That house is the deepest of the three pairwise lowest common ancestors. Each sister's walk lies on two of the three pair ways, so the total is half the sum of the three distances. O(n).

## Writing The Solution

Read the input, call `bestHouse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-sisters-least-travel-hou-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: meeting at the common elder of all three, which can be far too high.

**For three nodes, the best meeting place is the deepest pairwise meeting.**
