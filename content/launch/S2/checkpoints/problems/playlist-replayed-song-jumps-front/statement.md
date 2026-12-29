**Print a playlist, top to bottom, after `q` replay presses.**

Songs `1` to `n` start in the order `1, 2, ..., n` from top to bottom. Each press picks the song at **position** `k` (position `1` is the top). It moves to the top, the songs that were above it move down one place, and the songs below it do not move.

Write `replaySongs(n, ks)` (in Python and C: `replay_songs`), which returns the final order.
