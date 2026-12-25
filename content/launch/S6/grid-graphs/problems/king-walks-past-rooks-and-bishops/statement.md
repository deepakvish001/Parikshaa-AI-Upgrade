A large chess-like board has `n` rows and `m` columns. `K` is your king, `E` is the goal, `R` is an enemy rook, `B` is an enemy bishop and `.` is an empty square.

A rook attacks in the 4 straight directions, a bishop in the 4 diagonal directions. An attack goes on square by square until the first piece (rook or bishop) in that line. It covers that piece's square and stops there. **Your king never blocks an attack**, and the enemy pieces never move.

In one move the king steps to any of the 8 squares around him. He may not step onto an enemy piece or onto an attacked square. The square where he starts may be attacked.

**Find the fewest moves for the king to reach `E`**, or `-1` if he cannot.

Write the function `safeWalk(board)` (in Python and C: `safe_walk`) that returns the number.
