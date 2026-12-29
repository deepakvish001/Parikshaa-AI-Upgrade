**Find the number of boards, and the number of villages that lie inside a board's area.**

- `n` villages form a tree of canals starting at village `1`. Every other village `i` gets water through its parent `p`, and `p < i`.
- The **area** of a village is the village itself and every village that gets water through it.
- Each village has a balance `w`: litres saved (positive) or short (negative). An area is **self-supporting** if the sum of its balances is `0` or more.
- A board goes at a village if its area is self-supporting and **no village above it** on the way to village 1 has a self-supporting area.

Write `surplusBoards(n, parent, w)` (in Python and C: `surplus_boards`) that returns both numbers.
