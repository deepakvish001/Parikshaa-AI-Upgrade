## Problem

**Count dyeings of a narrow grid where side neighbours differ and no small block shows four dyes.**

```text
Input   Output
2 2 3   18
```

With three dyes the block rule changes nothing, so every proper dyeing of the four squares counts.

## Understand The Problem

- `h` is at most 6, but `k` can be a billion.
- Only blocks of `2 × 2` squares are limited.
- The answer is taken modulo `1000000007`.

> **Note:** A plain profile with dye numbers would need `k^h` states.

## Coming Up With The Solution

### Example 1: a new square inside a block

Let the squares above and left be red and blue, and the diagonal one green. The new square cannot be red or blue, and a fourth dye is forbidden, so only green is left. If above and left are both red, the new square may be any dye except red, so `k − 1` ways.

**Why this example?** The number of choices depends on which cells are equal, not on their names.

### Brute force

Try all `k` dyes on every square and check the rules.

### Optimal

Swapping dye names keeps the rules, so two boundaries with the same equality pattern have the same number of completions. Fill cell by cell, column by column. Keep the last `h` cells and the one diagonal cell that the block rule needs. Renumber their dyes by first appearance. A new cell uses one of the `m` dyes in the state, weight 1, or a dye not in the state, weight `k − m`. The number of patterns is only a few thousand.

## Writing The Solution

Read the input, call `paintBackdrops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:backdrop-dye-three-in-square-run]]

The time complexity is O(w · h · S · h), S is a few thousand patterns and the extra space is O(S).

Common mistake: Dropping the diagonal cell, or letting a new dye count `k` ways.

**When colour names do not matter, store only which cells are equal.**
