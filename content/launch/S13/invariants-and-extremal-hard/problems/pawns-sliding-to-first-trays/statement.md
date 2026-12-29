**Count the seconds in which at least one pawn slides, until nothing can slide.** There are `n` trays in a row. Each has room for `s` pawns, and tray `i` holds `c_i` pawns now. Pawns slide towards tray 1.

Between tray `i` and tray `i + 1` is a gate. Every second all gates work **at the same moment**, looking at the trays as they were at the start of the second. If tray `i` had a free place and tray `i + 1` had at least one pawn, exactly one pawn slides from `i + 1` to `i`. Otherwise nothing passes.

So a tray can give one pawn left and get one from the right in the same second. A tray full at the start of a second gets nothing in that second, even if it gives one away.

Write `secondsToRest(s, c)` (in Python and C: `seconds_to_rest`) that returns this number.
