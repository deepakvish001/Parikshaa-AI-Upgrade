## Problem

**For each chamber, find the closest pair of equal marks inside its branch.**

```text
Input         Output
6             2 2 -1 -1 -1 -1
5 8 6 2 2 8
1 1 2 2 3
```

Chambers 4 and 5 are children of chamber 2 and both have mark 2, so chambers 2 and 1 get 2. The other pair, chambers 2 and 6, is 3 pipes apart and is not better.

## Understand The Problem

- The branch of `v` includes `v`, so a pair may use `v` itself.
- The two chambers must be different.
- The answer of a chamber is never larger than any answer below it.

> **Note:** Marks are up to a billion, so keep them in a map, not in an array.

## Coming Up With The Solution

### Example 1: a line with three equal marks

Take a line 1-2-3-4 with marks 7, 7, 1, 7. Chamber 4 alone has no pair. At chamber 2 the marks 7 are 2 apart, so its answer is 2. At chamber 1 the nearest 7 below is chamber 2, at distance 1.

**Why this example?** It shows that only the shallowest chamber of a mark matters once you move up.

### Brute force

Try every pair with equal marks and walk to their meeting chamber. With 100000 equal marks this is billions of pairs.

### Optimal

A best pair has a highest chamber on its route. Above the branch, only the shallowest chamber of each mark can ever help. So keep a map from mark to smallest depth. Join a child's map into its parent's, moving the smaller one into the larger. Every shared mark gives `d1 + d2 - 2 * depth[p]`. Also keep the best answer of the children. An entry moves only when its map at least doubles, so there are few moves.

## Writing The Solution

Read the input, call `shortestPipes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:same-mark-chambers-short-pipe-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: overwriting a stored depth with a deeper one, or losing the child's own answer.

**Keep only what a higher meeting point can still use, and merge small into big.**
