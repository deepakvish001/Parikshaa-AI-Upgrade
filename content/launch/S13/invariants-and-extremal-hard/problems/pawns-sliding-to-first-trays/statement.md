A chess club in Nagpur keeps its pawns in a row of `n` trays. Each tray has room for `s` pawns, and tray `i` holds `c_i` pawns now. The shelf is tilted, so pawns slide towards tray 1.

Between tray `i` and tray `i + 1` there is a gate. Every second, all gates work **at the same moment**. A gate looks at the trays as they were at the start of the second. If tray `i` had a free place and tray `i + 1` had at least one pawn, exactly one pawn slides from tray `i + 1` to tray `i`. Otherwise nothing slides through this gate.

So in one second a tray can give a pawn to the left and get one from the right. A tray that was full at the start of the second gets nothing in that second, even if it gives a pawn away.

After some time nothing can slide any more. **Find the number of seconds in which at least one pawn slides.**

Write the function `secondsToRest(s, c)` (in Python and C: `seconds_to_rest`) that returns this number.
