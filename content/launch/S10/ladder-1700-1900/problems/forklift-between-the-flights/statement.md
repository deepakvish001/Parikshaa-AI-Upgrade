Find the earliest minute at which all pallets can be moved, avoiding the closed time blocks.

There are `n` pallets, and pallet `i` takes `t[i]` minutes. One pallet is moved at a time, in any order you choose.

There are `m` closed blocks. Block `j` starts at minute `s` and ends at minute `e`. From `s` to `e` no pallet may be in the middle of being moved: a move has to finish at or before `s`, or start at or after `e`. A move cannot be paused and continued later. Between moves you may wait any time.

Work starts at minute `0`. **Return the earliest minute at which all pallets have been moved.**

Write the function `earliestFinish(t, blocks)` (in Python and C: `earliest_finish`).
