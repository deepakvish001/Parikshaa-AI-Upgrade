A temple stands on stone `1`. From it, paths of stones branch out as a tree: stone `i > 1` has a parent `p[i] < i`, which is one step closer to the temple. The **depth** of a stone is the number of steps from stone `1`. Stone `i` holds `a[i]` diyas (lamps).

Two devotees take turns. In one turn a devotee picks **one** stone with depth at least `d`, takes **one or more** of its diyas, and carries them **exactly `d` steps** towards the temple and leaves them on that stone, where a later turn may pick them up again. A devotee who has no move loses. Both play as well as possible.

A move is a pair (stone, number of diyas). **Count the moves the first devotee can make now that leave the other devotee unable to win.** The count is `0` if the first devotee loses anyway.

Write the function `countWinningMoves(n, d, p, a)` (in Python and C: `count_winning_moves`).
