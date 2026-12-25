On the Holi match day, the scorer writes every ball as one small letter, so the whole match becomes a string `s`. A **clip** is a substring: one or more neighbouring balls.

The TV channel calls a clip **fair** if every letter that occurs in it occurs **at least `k` times** in that clip. A letter that does not occur in the clip does not matter.

**Find the length of the longest fair clip and where it starts.** If several fair clips have that length, take the one that starts first. If there is no fair clip, give length `0` and start `0`.

Write the function `longestClip(s, k)` (in Python and C: `longest_clip`) that returns the length and the start position, counted from 1.
