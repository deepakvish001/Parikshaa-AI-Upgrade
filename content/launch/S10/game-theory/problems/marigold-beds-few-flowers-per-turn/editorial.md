## Problem

**Count the first moves that win, and find the smallest pluck among them.**

```text
Input     Output
4 3       3 2
3 2 2 1
```

The values are 3, 2, 2 and 1, their XOR is 2, and three beds can be changed to fix it.

## Understand The Problem

- A move changes exactly one bed by 1 to `k` flowers.
- The count is over pairs of bed and number of flowers.
- The second number is the smallest pluck, not the bed.

> **Note:** A winning move leaves a position whose XOR of values is 0.

## Coming Up With The Solution

### Example 1: a move that wraps around

Take k = 3 and beds 4 and 1. Their values are 0 and 1, so the total is 1. The first bed needs value 1, which is above its value 0. Plucking 3 flowers leaves 1 flower, value 1. The second bed needs value 0 and plucks 1. So 2 moves, smallest 1.

**Why this example?** It shows that a bed can move to a larger value, something plain Nim never does.

### Brute force

Find the value of each size by trying all moves, then try every first move. The work grows with the flowers times k, far too slow for sizes of 10^9.

### Optimal

One bed alone is lost exactly at multiples of k + 1, and its Grundy value is a mod (k + 1). Several beds are a sum of games, so XOR the values. For a bed with value g, the new value must be t = g XOR total. If t is above k, no move works. If t is below g, pluck g - t. If t is above g, pluck g + k + 1 - t, which needs that many flowers in the bed. Each bed gives at most one move.

## Writing The Solution

Read the input, call `winningPlucks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:marigold-beds-few-flowers-per-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: keeping only the moves that lower the value.

**Under a cap, a pile can climb in value by wrapping around.**
