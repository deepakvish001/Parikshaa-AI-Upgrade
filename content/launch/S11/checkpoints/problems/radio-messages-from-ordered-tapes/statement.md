Count the different messages a forger can build from `k` tapes, modulo `1000000007`.

- Tape `i` (from `1` to `k`) holds a string of small letters.
- He cuts one **clip** from tape `1` (a continuous piece, possibly empty), then one from tape `2`, then tape `3`, and so on up to tape `k`, and joins the `k` clips in this order.
- Two messages are the same if they are the same string, however they were cut.
- The empty message counts too.

Write the function `countMessages(tapes)` (in Python and C: `count_messages`). **Return the number of different messages modulo `1000000007`.**
