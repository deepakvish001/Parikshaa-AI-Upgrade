## Problem

**Find the fewest presses that make the row dark and count the orders in which they can be done.**

```text
Input     Output
1010011   3 6
```

The lit lamps are 1, 3, 6 and 7. They form the blocks 1 to 3 and 6 to 7, with 3 presses in all and 6 orders.

## Understand The Problem

- A press needs at least one lit lamp of the two.
- An odd number of lit lamps can never reach zero.
- Count only the shortest ways.

> **Note:** Presses in different blocks touch different lamps.

## Coming Up With The Solution

### Example 1: one block of three pairs

For `1001` the pairs are (1,2), (2,3), (3,4). The first press must be at an end, say (1,2). Then (2,3) or (3,4) has a lit lamp. There are 2 · 2 · 1 = 4 orders.

**Why this example?** The middle pair starts with two dark lamps, so it cannot go first.

### Brute force

Try every sequence of presses with a breadth first search over rows. There are up to 2 to the power n rows.

### Optimal

The leftmost lit lamp can only be cleared by its right pair, which pushes the light on until it meets the next lit lamp. So the lit lamps pair up in order and a block of length `L` uses `L` presses, each once. Inside a block only the two ends hold light, so each press takes the leftmost or rightmost pair left, giving `2^(L-1)` orders. Blocks are independent, so multiply by `total! / (L1! · L2! · ...)` to mix them.

## Writing The Solution

Read the input, call `darkPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:school-lamps-neighbour-press-o-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting all `L!` orders of a block, or forgetting to mix the blocks.

**Find what is forced first, then count the free choices.**
