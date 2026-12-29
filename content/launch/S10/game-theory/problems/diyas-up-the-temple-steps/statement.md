Count the winning moves in a lamp moving game on a tree.

- A temple is on stone `1`. Stone `i > 1` has a parent `p[i] < i`, one step closer. The **depth** of a stone is its number of steps from stone `1`.
- Stone `i` holds `a[i]` diyas.
- Two players take turns. A turn picks **one** stone of depth at least `d`, takes **one or more** of its diyas, and carries them **exactly `d` steps** towards the temple, leaving them there. They may be picked up again later.
- A player with no move loses. Both play as well as possible.

A move is a pair (stone, number of diyas). **Count the moves the first player can make now that leave the other unable to win.** The count is `0` if the first player loses anyway.

Write the function `countWinningMoves(n, d, p, a)` (in Python and C: `count_winning_moves`).
