## Problem

**Add one cable so that the most pairs of villages survive any single cut.**

```text
Input   Output
6 6     10
1 2
2 3
3 1
3 4
4 5
4 6
```

The triangle is one safe group. Villages 4, 5 and 6 hang on bridges. Closing the path from the triangle to 5 makes a ring of five villages, which gives 10 pairs.

## Understand The Problem

- A pair is safe when no bridge lies between the two villages.
- Parallel cables are never bridges.
- The answer includes the pairs that are safe now.

> **Note:** Once bridges are removed, each remaining piece is one group, and the groups with the bridges form a tree.

## Coming Up With The Solution

### Example 1: groups on a line

Take groups of sizes 2, 1 and 3 in a row, joined by two bridges. Already safe are 1 and 3 pairs, so 4. Closing the whole path adds 2 times 1, 2 times 3 and 1 times 3, that is 11. The total is 15, all pairs of 6 villages.

**Why this example?** The gain is made of products of group sizes, not of the path length.

### Brute force

Try every new cable and find the bridges again by removing cables one at a time. This costs about n squared times m squared.

### Optimal

Build the bridge tree with low links. The new cable turns one tree path into a single group, so the gain is the sum of products of all two sizes on it. A best path ends in leaves. Take a centre of the tree with size w. A half path from it has a total S and a pair sum P. Joining halves a and b gives (P_a + w S_a) + S_a S_b + (P_b + w S_b). For each b this is the maximum of lines with slope S_a at the point S_b, so keep a Li Chao tree and feed it one branch at a time. Then repeat the same inside every part that is left.

## Writing The Solution

Read the input, call `safestPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-new-cable-most-safe-pairs-run]]

The time complexity is O(n log² n + m) and the extra space is O(n + m).

Common mistake: keeping only the heaviest half path of every child. A lighter one may carry more pairs and win.

**When a path value mixes both halves as a product, think of lines.**
