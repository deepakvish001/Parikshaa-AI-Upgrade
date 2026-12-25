## Problem

**After every event, find the cheapest way to dry all crystals that have come so far.**

```text
Input     Output
2 4       2
1 1       4
1 9 2 3   13
1 9 1 8   9
1 9 4 5
2 2
```

The prices are 2, then 1 + 3 = 4, then 4 + 9 = 13. The new place in oven 2 saves 9 - 5 = 4, so the last price is 9.

## Understand The Problem

- A crystal is never fixed to a spot. Only the final sum matters after each event.
- The shelf is like an oven with endless places.
- A new place never makes the price larger.

> **Note:** The sum can reach `2 · 10^13`, so use 64 bits.

## Coming Up With The Solution

### Example 1: one push through two ovens

Both ovens have one place. Crystal A has prices 9, 2, 3 and sits in oven 1. Crystal B with prices 9, 1, 8 comes. Straight into oven 2 it adds 8. If it pushes A to oven 2, it adds 1 + (3 - 2) = 2. The chain is cheaper.

**Why this example?** The best spot of the new crystal is taken, and the best answer moves an old one.

### Brute force

Solve everything again after every event. With 20000 events and thousands of places this never ends.

### Optimal

Look at the spots as nodes. The edge from `x` to `y` costs the smallest `price_y - price_x` of a crystal that sits in `x`. Take it from a heap for this pair, and drop entries whose crystal has left. A new crystal starts with its own prices, and the chain ends at a spot with a free place. For a new place in `j`, every spot starts with 0 and the chain ends at `j`. Bellman-Ford on `m + 1` nodes finds the chain. The old plan was the best, so no loop is negative, and one chain is enough.

## Writing The Solution

Read the input, call `ovenCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crystals-that-change-ovens-run]]

The time complexity is O(q · (m^3 + m^2 log q)) and the extra space is O(q · m^2).

Common mistake: moving only the new crystal, or only one old crystal after it.

**Many items in few boxes: let the boxes be the graph, and let heaps choose the items.**
