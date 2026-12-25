A school radio plays `n` songs one after another. Each play has the song's id. A chart shows the **top song**.

- After the first play, that song is the top song.
- Another song takes the top spot only when its number of plays so far becomes **strictly greater** than that of the current top song. A tie changes nothing.

**Find how many times the top spot passed to a different song, and which song is on top at the end.**

Write the function `topChanges(n, song)` (in Python and C: `top_changes`) that returns these two numbers.
