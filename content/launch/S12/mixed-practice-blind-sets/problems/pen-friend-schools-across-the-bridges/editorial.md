## Problem

**Choose m pairs of different islands with the smallest total walking length.**

```text
Input   Output
5 2     4
1 2
2 1
3 2
1 7
```

Schools 1 and 2 make one pair, and schools 3 and 4 the other. Each pair is one bridge of length 2, so the total is 4.

## Understand The Problem

- `par[i]` and `w[i]` describe the bridge from island `i` towards a smaller island.
- Exactly `m` pairs are needed, and no school is used twice.
- Totals pass 32 bits, so use 64-bit integers.

> **Note:** We do not have to decide who is paired with whom. Only the set of 2m schools matters.

## Coming Up With The Solution

### Example 1: a fork with two schools on one side

Island 2 hangs from 1 by a bridge of length 10. Islands 3 and 4 hang from 2 by bridges of length 1. For one pair, choose islands 3 and 4. Below the long bridge there are two chosen schools, an even number, so it is not walked. The total is 2.

**Why this example?** It shows that a long bridge costs nothing when the schools below it pair up among themselves.

### Brute force

Try all pairings. Even for 30 islands the number of ways is far beyond any time limit.

### Optimal

Fix the chosen set. In the cheapest pairing no bridge is used by two pairs, because two such pairs could swap partners and walk less. So a bridge is used once when an odd number of chosen schools lie below it. Now keep, for each island, the best cost for every count of chosen schools in its subtree. Join a child by trying every split of the count, and add the bridge length when the child's count is odd. The loops go only up to the subtree sizes, so every two islands meet once: O(n^2) in total.

## Writing The Solution

Read the input, call `leastWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pen-friend-schools-across-the-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: taking the closest pair first, or looping up to 2m for every child, which is far slower.

**On a tree, parity of the count below an edge often says everything about that edge.**
