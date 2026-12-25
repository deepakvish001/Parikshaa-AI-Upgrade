A drama troupe has ordered costumes of `k` kinds: it needs `need[j]` pieces of kind `j`. The costume room has `w` tailors. Tailor `i` comes in at minute `ready[i]` and then takes `per[i]` minutes for one piece, whatever its kind. The tailor knows only some kinds: `can[i]` is a string of `k` characters, and its `j`-th character is `1` if the tailor can stitch kind `j`.

A tailor stitches one piece at a time, and one piece is stitched by one tailor. Different pieces of the same kind may go to different tailors. All tailors work at the same time.

**Find the earliest minute by which every piece can be finished.** If some kind cannot be stitched by anyone, the answer is `-1`.

Write the function `earliestMinute(need, ready, per, can)` (in Python and C: `earliest_minute`) that returns this minute.
