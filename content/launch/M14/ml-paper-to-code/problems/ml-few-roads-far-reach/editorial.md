## Problem

**Build a graph with at most `R` links a point in two passes of search, prune and link back, then answer questions by walking on it.**

```text
Input            Output
1                2
5 1 3 3 20 2 2   8 1 3
0                10 0 1 3
2                3 3 4
3                3 0 1
6                4
10
4 0 2 1 3
7
-5
```

Point 2 at coordinate 3 is the most central, so it is the start. After pass 1 its links are 1 and 3, since point 1 leads to point 0. With alpha 2 the link to 0 stays as well, and the graph has 10 links in place of 8.

## Understand The Problem

- Only the opened points of the search are candidates, not its final list.
- The old links of a point are candidates too, each time it is pruned.
- The start graph depends on `n` and `R` alone, so every run gives the same graph.

> **Note:** The first pass with alpha 1 makes a tidy graph of short links. The second pass brings back some long links, so a walk needs fewer steps; that matters when each opened point is a read from disk.

## Coming Up With The Solution

### Example 1: one prune on a line

Point p is at 0, the candidates are at 1, 2, 3 and -4, alpha is 2, R is 3. The nearest is 1: it stays. For 2 the rule asks 2 · 1 ≤ 2, true, so 2 goes. For 3 it asks 2 · 2 ≤ 3, false, so 3 stays a candidate. For -4 it asks 2 · 5 ≤ 4, false. Next comes 3, then -4: the links are 1, 3 and -4. With alpha 1 point 3 would go as well.

**Why this example?** It has an equality and a point that only the larger alpha saves.

### Brute force

Follow the text with plain lists and measure every distance again: with 1000 points of 16 coordinates and lists of 40 it takes many seconds.

### Optimal

All decisions compare distances, so square both sides: `tenths² · D(c, x) ≤ 100 · D(p, x)` holds in whole numbers, and no root or rounding can turn a tie. One matrix product gives all squared distances. In the search keep the list sorted and insert new points in place. In a prune sort the candidates once; the first one left is always the next link. After the prune of `p`, go through its new links, add `p` to each, and prune a point that now has `R + 1`.

## Writing The Solution

Read the input, call `build`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 d + n (L R + R^3)) and the extra space is O(n^2).

Common mistake: Squaring the distances and leaving alpha alone. With alpha 1 both rules agree, so the first pass looks right and only the second one is off.

**A link is worth keeping only when no nearer link already leads that way.**
