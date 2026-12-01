At Itarsi junction, a goods rake arrives on the main line with its coaches in order: coach 1 first, then coach 2, and so on up to coach `n`. Next to the main line there is a **dead-end siding**: a short track that is closed at one end, so coaches can go in and come out only through its open end. The coach that went in last is the first that can come out.

The shunting staff can make two kinds of moves:

- `I`: move the next arriving coach from the main line **into** the siding;
- `O`: move the coach at the open end of the siding **out** to the departure line.

A coach cannot go straight from the main line to the departure line: it must pass through the siding. The coaches must reach the departure line in a given order `p_1, p_2, …, p_n`.

**For each order, print the moves as a string of `I` and `O`, or `NO` if the order cannot be made.** When the order can be made, the moves are always the same, so the answer is unique.

Write a function `sidingMoves(n, p)` (in Python and C: `siding_moves`) that returns the moves, or says that the order is impossible.
