An order needs `need[j]` pieces of each kind `j`, for `k` kinds, and there are `w` tailors. **Find the earliest minute by which every piece can be finished.** If some kind cannot be stitched by anyone, the answer is `-1`.

- Tailor `i` comes in at minute `ready[i]` and then takes `per[i]` minutes for one piece, whatever its kind.
- `can[i]` is a string of `k` characters; its `j`-th character is `1` if the tailor can stitch kind `j`.
- A tailor stitches one piece at a time, and one piece is stitched by one tailor.
- Different pieces of the same kind may go to different tailors.
- All tailors work at the same time.

Write the function `earliestMinute(need, ready, per, can)` (in Python and C: `earliest_minute`) that returns this minute.
