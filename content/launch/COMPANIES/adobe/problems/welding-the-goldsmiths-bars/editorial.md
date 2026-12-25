## Problem

**Weld neighbours to leave as few bars as possible.**

```text
Input     Output
4         2
2 2 3 8
```

The bars `2 2 3` become one bar of grade 4. The bar `8` is too far from its neighbour, so 2 bars remain.

## Understand The Problem

- A welded bar always covers an unbroken stretch of the starting row.
- Welding is allowed for equal grades and for grades that differ by 1.
- The order of the welds matters, so no fixed rule for picking the next pair is safe.

> **Note:** In the usual version only equal grades join, so a stretch has one possible grade. Here the same stretch can end with different grades: `2 1 1 2 2` can become 4 or 5.

## Coming Up With The Solution

### Example 1: a row where order matters

Take `5 4 3`. Welding `5` and `4` gives `6 3`, and it stops with 2 bars. Welding `4` and `3` first gives `5 5`, which becomes one bar of grade 6. So 1 bar is the answer.

**Why this example?** A method that welds from the left gets stuck on this row.

### Brute force

Try every allowed weld and repeat on the shorter row. The number of orders grows faster than exponentially, so it only works for about 10 bars.

### Optimal

Let `can[l][r]` be the set of grades the stretch `l..r` can become, stored as bits. A stretch of one bar holds its own grade. A longer one tries every split into two parts with sets `a` and `b`: grades that are equal (`a & b`) or 1 apart (`a & (b << 1)` and `(a << 1) & b`) give the higher grade plus 1. Then `best[l]` is the minimum of `1 + best[r+1]` over all `r` with a non-empty set.

## Writing The Solution

Read the input, call `fewestBars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:welding-the-goldsmiths-bars-run]]

The time complexity is O(n³) and the extra space is O(n²).

Common mistake: welding greedily, or storing only whether a stretch becomes one bar and not at which grade.

**When merges change values, put the reachable values of each interval in the state.**
