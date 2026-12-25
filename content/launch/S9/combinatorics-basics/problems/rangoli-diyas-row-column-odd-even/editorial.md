## Problem

**After each holder, count the lightings that give every row and column its odd or even wish.**

```text
Input   Output
2 2 4   1 1 1 2
1 0
1 0
1 1
1 2
2 2
2 1
```

The first three holders form a path through both rows and both columns, so each diya is forced. The fourth closes a square, and one diya becomes free.

## Understand The Problem

- A holder is one yes or no choice that changes one row and one column.
- Empty lines still have wishes, and `0` lit diyas is even.
- The count can be `0` now and positive later.

> **Note:** Think of `h + w` dots, one per row and column, and each holder as an edge between them.

## Coming Up With The Solution

### Example 1: a tail hanging from a square

Take rows `R1, R2` and columns `C1, C2`, where only `C2` and `R2` want odd. Holders `(1,1)`, `(1,2)`, `(2,1)` form a path `C2 - R1 - C1 - R2`. Its ends are the two odd lines, so lighting all three works, and it is the only way. Adding `(2,2)` closes the loop: choose that diya freely, then the other three follow, `2` ways.

**Why this example?** It shows a forced path and then one free choice.

### Brute force

Try all `2^k` lightings after every holder. Already `k = 40` is hopeless.

### Optimal

Every diya flips two dots, so the number of odd lines inside one connected piece is always even. A piece whose wishes add to an odd number makes the answer `0`. Otherwise take a spanning tree of each piece. Choose the other edges freely; then peel leaves, and each leaf forces its tree edge. So the count is `2` to the number of loop-closing holders. Union-find keeps the pieces, their parity, and the number of odd pieces.

## Writing The Solution

Read the input, call `waysAfterEach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-diyas-row-column-odd-e-run]]

The time complexity is O((h + w + k) · α) and the extra space is O(h + w).

Common mistake: forgetting rows that have no holder yet but want an odd number.

**Parity choices on a graph: tree edges are forced, the rest are free.**
