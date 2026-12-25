## Problem

**Count the non-empty squads whose smallest plus largest speed value is at most the limit.**

```text
Input        Output
5 11         11
9 3 11 5 1
```

Sorted values are `1, 3, 5, 9, 11`. Smallest 1 can go with largest up to 9, so the three players 3, 5, 9 are free: 8 squads. Smallest 3 can only reach 5: 2 squads. Smallest 5 is alone: 1. Total 11.

## Understand The Problem

- A squad is chosen by players, so equal values at different places count separately.
- A single player is both the smallest and the largest.
- The answer is taken modulo `998244353`.

> **Note:** The order of the players in the input does not change which squads are safe.

## Coming Up With The Solution

### Example 1: four players and one limit

Take values `2, 4, 6, 7` with limit 9. Player 2 can go with 7, so 4, 6 and 7 are free: `2^3 = 8` squads. Then 4 with 7 is 11, so drop 7. With 6 it is 10, drop 6. Now 4 alone is 8, which fits: 1 squad. Total 9.

**Why this example?** It has a right pointer move and ends with one player alone, the case that is easy to lose.

### Brute force

Make every group and check it. With n players there are 2^n groups, so only about 20 players are possible.

### Optimal

Sort the values. Keep `i` at the smallest and `j` at the largest. If `a[i] + a[j]` fits, then keeping `a[i]`, every choice from the `j - i` players after it up to `j` is safe: add `2^(j - i)` and move `i`. Otherwise `a[j]` is too big for any later `i` too, so move `j`. Precompute the powers of two modulo the prime.

## Writing The Solution

Read the input, call `countSquads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-count-safe-squads-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `i < j`, which loses the squad of one player, or a shift that overflows.

**After sorting, a whole set of squads is counted by one power of two.**
