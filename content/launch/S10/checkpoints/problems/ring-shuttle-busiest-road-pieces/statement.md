The hotels of the airport city stand on a ring road with `n` shuttle stops, numbered `1` to `n` clockwise. Road piece `i` joins stop `i` to stop `i+1`, and piece `n` joins stop `n` back to stop `1`.

Tonight `m` guests book a ride. Guest `j` goes from stop `a_j` to stop `b_j` along the **shorter** way round the ring. If both ways use the same number of pieces, the guest goes **clockwise**. The **load** of a road piece is the number of guests who travel over it.

**Find the largest load, and how many road pieces carry exactly that load.**

Write the function `busiestPieces(n, from, to)` (in Python and C: `busiest_pieces`) that returns the two numbers.
