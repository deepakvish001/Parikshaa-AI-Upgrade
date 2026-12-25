## Problem

**Build two rows of 2^k cards that are balanced at every gap and keep the fixed cards.**

```text
Input   Output
3       RRRBRRBR
RRRR    RRRBBBRB
```

The rows grow from `R`, `R` to `RR`, `RB`, then `RRRB`, `RRBR`, and then to the printed rows. No step needed a swap, because all fixed cards are red.

## Understand The Problem

- The gap runs over the whole row, so 4095 conditions hold at once for `k = 12`.
- One row alone cannot do it: at gap `n - 1` it has only one pair.
- The fixed places are exactly the first cards of the new halves.

> **Note:** With `R = +1` and `B = -1` the condition says: the products of all pairs of one gap add up to 0.

## Coming Up With The Solution

### Example 1: k = 2, fixed cards B, R, R

Start with `B` and `B`. Card 2 must be `R`, but the second row starts with `B`. So the first row takes the turned half: `BR` and `BB`. Card 3 must be `R`, again a swap: `BRRR` and `BRBB`. Gap 1 has 2 + 1 equal pairs of 6.

**Why this example?** Both steps need the swap, so the sign rule can be seen.

### Brute force

Try all colours. For 16 cards a row this is about 4 billion pairs of rows.

### Optimal

Let `a` and `b` be good rows. Look at `a b` and `a -b`. Pairs inside the first halves give the products of `a` twice, pairs inside the second halves those of `b` twice, and together they are 0. A pair across the middle has a card of `a` and a card of `b`. Its product appears once with plus and once with minus. So the new rows are good. The two new rows may also change places. The second row always starts with the colour of card 1, so choose the order in which the new half starts with the fixed colour.

## Writing The Solution

Read the input, call `cardRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-card-rows-balanced-every-g-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: turning the half in the first row but not changing the second row. The products across the middle then add up.

**Double the rows, let the signs cancel, and use the free choice in each step for the extra rule.**
