A timber yard has `n` bays in a straight line, numbered `1` to `n`. Bay `i` holds `c_i` planks. The owner wants it to hold `e_i` planks.

Two workers always work together. In one **move** they pick a plank in bay `i` and a plank in bay `j` with `i < j`. One carries the first plank to bay `i+1`, and the other carries the second plank to bay `j−1`. No other way of moving planks is allowed.

**Reach exactly the wanted counts with as few moves as possible, or say that it cannot be done.**

Moves can be written in groups: a line `p q h` means `h` moves in a row, which start with one plank in bay `p` and one in bay `q` and carry these same two planks `h` bays toward each other. Every single move must obey `i < j`. Use at most `200000` lines. Any best plan is accepted.

Write the function `carryPlanks(c, e)` (in Python and C: `carry_planks`) that returns the number of moves and the list of lines, or nothing (in Python `None`, in C `-1`) if it cannot be done. In C it writes the lines into `from_left`, `from_right`, `steps` and their number into `lines`, and returns the number of moves.
