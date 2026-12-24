## Problem

**Find the fewest minutes for the cousins to meet and then reach the gate together.**

```text
Input   Output
1 5 3   6
A.G.B
```

A and B are each 2 moves from the gate, so with 3 minutes a move both arrive at minute 6. Meeting anywhere else is not faster.

## Understand The Problem

- Alone, one move costs `k` minutes; together it costs 1.
- They move at the same time, so meeting takes as long as the one with more moves.
- Waiting is allowed, so arriving early costs nothing extra.

> **Note:** The meeting cell is yours to choose. With `k` equal to 1 the gate is as good a place as any.

## Coming Up With The Solution

### Example 1: a shared corridor

Take one row `A.B..G` with `k` equal to 4. A is 5 moves from the gate and B is 3. Meeting at the gate takes 4 times 5, that is 20. Meeting at B's cell takes 2 moves for A, 8 minutes, and then 3 minutes together, 11. Meeting in between, one move from each, takes 4 plus 4, that is 8.

**Why this example?** It shows that meeting early pays off when walking alone is slow.

### Brute force

Try each open cell as the meeting place and search from it. With 90000 cells that is 90000 searches of 90000 cells each.

### Optimal

A walk can be reversed, so the moves from a cell to A equal the moves from A to the cell. Search once from A, once from B and once from the gate. Every cell then has three numbers. If any of them is missing, the cell cannot be used. Otherwise its cost is `k` times the larger of the first two, plus the third. Take the smallest cost over all cells, or -1 if no cell has all three. The largest cost stays far below the 32-bit limit.

## Writing The Solution

Read the input, call `leaveTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cousins-meet-then-walk-home-run]]

The time complexity is O(r·c) and the extra space is O(r·c).

Common mistake: sending both cousins straight to the gate, which ignores the faster walk together.

**Run one search from each fixed point, then judge every cell in constant time.**
