A long signboard shows a word `s`. A shopkeeper wants a plank cut from it: the letters from position `l` to position `r`. Before he pays, he asks how much of the plank's **start** is a mirror.

For each request, **find the length of the longest piece that starts at position `l`, ends at or before position `r`, and reads the same from both ends.** The board is not really cut, so requests do not change it.

Write the function `mirrorStarts(s, queries)` (in Python and C: `mirror_starts`) that returns one length for each request.
