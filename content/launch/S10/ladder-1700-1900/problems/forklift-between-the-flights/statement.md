A forklift must move `n` pallets across the airport apron. Pallet `i` takes `t[i]` minutes. The forklift moves one pallet at a time, and you may choose the order.

The apron is closed to the forklift during `m` blocks. Block `j` starts at minute `s` and ends at minute `e`. During the minutes from `s` to `e` the forklift must not be in the middle of a pallet: a move has to finish at or before `s`, or start at or after `e`. A move cannot be paused and continued later. Between moves the forklift may wait for any time.

The work starts at minute `0`. **Find the earliest minute at which all pallets have been moved.**

Write the function `earliestFinish(t, blocks)` (in Python and C: `earliest_finish`) that returns this minute.
