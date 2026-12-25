## Problem

**Count, for every total, the choices of one captain and one scoring way per player.**

```text
Input     Output
3         0 2 2 3 1 3 1
1 1 1
1 0 1
2 1 0 1
```

With captain 1 the team scores 1, 3, 3 or 5; with captain 2 it scores 2, 3, 4 or 5; with captain 3 it scores 1, 2, 5 or 6. Counting these twelve values gives 0 2 2 3 1 3 1.

## Understand The Problem

- `w[r]` counts ways, so results multiply across players.
- The captain's `r` runs add `2r` to the total.
- The answer has `S+M+1` places because the best captain is the one with the largest `d`.

> **Note:** Doubling the runs is not the same as letting the captain play twice.

## Coming Up With The Solution

### Example 1: two small players

Let both players score 0 or 1. With the first as captain the totals are (1 + x²)(1 + x) = 1 + x + x² + x³. The second captain gives the same, so the counts are 2 2 2 2.

**Why this example?** It shows that each captain gives one product and the answer is their sum.

### Brute force

Take each captain in turn and multiply the players one by one. Even keeping two tables and adding players one by one costs about 2 billion steps for 25000 players.

### Optimal

Write player `i` as `F(x)`; as captain he is `F(x²)`. For a group of players keep `A`, the product without a captain, and `B`, the sum of products with exactly one captain. Two halves join by `A = A1·A2` and `B = B1·A2 + A1·B2`. Halve the list again and again. Each level multiplies polynomials of total length about `S`, so the total is `O(S log² S)` with the number theoretic transform.

## Writing The Solution

Read the input, call `captainTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-cricket-team-captain-dou-run]]

The time complexity is O(S log² S) and the extra space is O(S log S).

Common mistake: squaring the captain's polynomial. That counts two different scores, not one score twice.

**When one factor in a long product changes, carry the sum along with the product.**
