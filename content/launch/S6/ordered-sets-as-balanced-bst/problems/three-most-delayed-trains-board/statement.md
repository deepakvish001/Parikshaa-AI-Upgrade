A junction has a board that names the trains running latest. There are `q` messages, handled in order:

- `delay t m`: train `t` gets `m` more minutes of delay. A train that is not being tracked starts with `0` and is then tracked.
- `arrive t`: train `t` reaches the junction and is no longer tracked. If it was not tracked, nothing happens.
- `board`: show the board.

**For every `board`, give the numbers of the 3 tracked trains with the largest total delay, the latest first. When two trains have the same delay, the smaller train number comes first.** If fewer than 3 trains are tracked, give all of them. If none is tracked, give `-1`.

A train that arrived and gets a `delay` later starts again from `0`.

Write the function `lateBoard(messages)` (in Python and C: `late_board`) that returns one list for each `board`.
