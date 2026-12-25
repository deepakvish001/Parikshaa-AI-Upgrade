A playlist has `n` songs, numbered `1` to `n`. At first they are in the order `1, 2, ..., n` from top to bottom.

Sana then presses replay `q` times. Each time she picks the song at **position** `k` (position `1` is the top). That song moves to the top, and the songs that were above it move down by one place. The songs below it do not move.

**Print the playlist after all the presses, from top to bottom.**

Write the function `replaySongs(n, ks)` (in Python and C: `replay_songs`) that returns the final order.
