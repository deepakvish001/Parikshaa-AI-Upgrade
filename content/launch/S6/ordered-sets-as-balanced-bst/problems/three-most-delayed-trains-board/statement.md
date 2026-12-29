For every `board` message, list the 3 tracked trains with the largest total delay.

There are `q` messages, handled in order:

- `delay t m`: train `t` gets `m` more minutes of delay. An untracked train starts from `0` and is then tracked.
- `arrive t`: train `t` arrives and is no longer tracked. If it was not tracked, nothing happens.
- `board`: show the board.

**For every `board`, give the numbers of the 3 tracked trains with the largest total delay, latest first. On equal delay, the smaller train number comes first.** With fewer than 3 tracked trains, give all of them. With none, give `-1`.

A train that arrived and gets a `delay` later starts again from `0`.

Write the function `lateBoard(messages)` (in Python and C: `late_board`) that returns one list for each `board`.
