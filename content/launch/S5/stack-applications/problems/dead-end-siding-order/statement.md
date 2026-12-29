Coaches arrive in order: coach 1 first, then coach 2, and so on up to coach `n`. A **dead-end siding** is a stack. Moves:

- `I`: the next arriving coach goes **into** the siding;
- `O`: the coach at the open end goes **out** to the departure line.

A coach must pass through the siding. Coaches must reach the departure line in the order `p_1, p_2, …, p_n`.

**For each order, print the moves as a string of `I` and `O`, or `NO` if the order cannot be made.** The answer is unique when it exists.

Write a function `sidingMoves(n, p)` (in Python and C: `siding_moves`) that returns the moves, or says that the order is impossible.
