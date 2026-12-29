Change the plank counts of `n` bays from `c_i` to `e_i` with as few moves as possible, or say that it cannot be done.

- The bays are in a line, numbered `1` to `n`.
- One **move** picks a plank in bay `i` and one in bay `j` with `i < j`. One goes to bay `i+1`, the other to bay `j−1`. No other moving is allowed.

Write moves in groups: a line `p q h` means `h` moves in a row, starting with one plank in bay `p` and one in bay `q`, carrying these same two planks `h` bays toward each other. Every single move must obey `i < j`. Use at most `200000` lines. Any best plan is accepted.

Write the function `carryPlanks(c, e)` (in Python and C: `carry_planks`). **Return the number of moves and the list of lines, or nothing (Python `None`, C `-1`) if impossible.** In C write lines into `from_left`, `from_right`, `steps`, their number into `lines`, and return the number of moves.
