**Find the fewest moves for your king `K` to reach `E`**, or `-1` if he cannot.

- The board has `n` rows and `m` columns. `R` is an enemy rook, `B` an enemy bishop and `.` an empty square.
- A rook attacks in the 4 straight directions, a bishop in the 4 diagonal directions. An attack goes square by square until the first piece (rook or bishop) in that line. It covers that piece's square and stops.
- **Your king never blocks an attack**, and enemy pieces never move.
- In one move the king steps to any of the 8 squares around him. He may not step onto an enemy piece or an attacked square.
- The square where he starts may be attacked.

Write `safeWalk(board)` (in Python and C: `safe_walk`) that returns the number.
