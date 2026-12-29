Find the largest load on any road piece of a ring, and how many pieces have it.

- A ring road has `n` stops, numbered `1` to `n` clockwise. Piece `i` joins stop `i` to `i+1`; piece `n` joins stop `n` to stop `1`.
- `m` guests ride. Guest `j` goes from `a_j` to `b_j` the **shorter** way. If both ways have the same number of pieces, **clockwise**.
- The **load** of a piece is the number of guests travelling over it.

**Find the largest load, and how many pieces carry exactly that load.**

Write the function `busiestPieces(n, from, to)` (in Python and C: `busiest_pieces`) that returns the two numbers.
