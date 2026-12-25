A museum has `n` rooms and `m` two-way doors. Visitors enter at room `1` and leave at room `n`, and a visitor in a hurry always takes a **shortest walk**: one that uses the fewest doors. There may be many such walks.

The guide wants to put posters only in rooms that **every** shortest walk passes through. **Find all these rooms, in the order a visitor reaches them.** Rooms `1` and `n` count too. If room `n` cannot be reached, the answer is `-1`.

Write the function `mustPass(n, doors)` (in Python and C: `must_pass`) that returns the list of these rooms, or an empty list if room `n` cannot be reached.
