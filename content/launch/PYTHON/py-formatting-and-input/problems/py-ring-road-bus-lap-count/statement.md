A team bus drives on a ring road round a cricket ground. The road has `m` stops, numbered `0` to `m - 1`. The bus starts at stop `0`, which has position `0`. Each move adds `k` to the position: a positive `k` drives forward by `k` stops, a negative `k` drives backward.

For a position `x`:

- the **lap** is the number of complete rounds, rounded down (so position `-1` is in lap `-1`);
- the **stop** is where the bus stands, from `0` to `m - 1`;
- **ahead** is how many stops the bus must drive forward to reach stop `0` (`0` if it is there).

**Write the function `ring_report(m, moves)`.** It returns a list with one tuple `(lap, stop, ahead)` for the position after each move.
