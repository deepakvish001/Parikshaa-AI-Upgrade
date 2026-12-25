## Problem

**For each L and v, count the walks from plot 1 that follow the first L bells and end at plot v.**

```text
Input   Output
2 2 3   5
AB      2
BA      2
11
10
01
11
4 1
3 1
2 2
```

The first four bells are `A B B A`. Each bell moves the pair of counts, and after the fourth it is (5, 2).

## Understand The Problem

- `words[k]` says what letter `k` turns into in one round.
- Block `(x, d)` is what letter `x` becomes after `d` rounds.
- The order of bells is the same for every query; only `L` and `v` change.

> **Note:** The order never has to repeat, so you cannot raise one period to a power.

## Coming Up With The Solution

### Example 1: the word AB and BA, six bells

The order is `A B B A B A A B`. For 6 bells, the block of `A` after 2 rounds, `ABBA`, fits. Next comes `B` after 2 rounds, `BAAB`, with 4 letters, but only 2 bells are left. So step inside it: its first child `B` after 1 round, `BA`, fits exactly.

**Why this example?** After the first big block, the rest is not the start of the order again. It is the start of a `B` block.

### Brute force

Ring the bells one by one and update the count at every plot. One query costs `L · m²`, which is about 4 · 10^20 steps at the limits.

### Optimal

One bell is a matrix, and a run of bells is the product of their matrices in order. Block `(x, d)` is the blocks `(y, d-1)` for the letters `y` of its word, joined. So its length is a sum and its matrix is a product of at most 4 matrices. Build them until the block of `A` reaches 10^18, about 60 rounds, capping lengths so they do not overflow. For a query, keep only the row of counts. Go down from `A`: apply each child block that fits and subtract its length, and move into the first child that does not fit. Each level costs at most 4 row times matrix steps.

## Writing The Solution

Read the input, call `bellWalks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-walks-bells-grow-by-rul-run]]

The time complexity is O(D · s · 4 · m³ + q · D · 4 · m²), D ≤ 60 rounds and the extra space is O(D · s · m²).

Common mistake: after the biggest block of `A`, starting again with blocks of `A`. The next bells belong to another letter.

**A self-similar order of steps needs one matrix per letter per level, not one power.**
