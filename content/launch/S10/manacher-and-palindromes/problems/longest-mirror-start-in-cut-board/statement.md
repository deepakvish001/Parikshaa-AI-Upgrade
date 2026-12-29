For each request, find the longest palindrome at the start of the substring from `l` to `r` of `s`.

A request `l r` takes the letters from position `l` to position `r`.

**Return the length of the longest piece that starts at position `l`, ends at or before position `r`, and reads the same from both ends.** Requests do not change `s`.

Write the function `mirrorStarts(s, queries)` (in Python and C: `mirror_starts`) that returns one length for each request.
