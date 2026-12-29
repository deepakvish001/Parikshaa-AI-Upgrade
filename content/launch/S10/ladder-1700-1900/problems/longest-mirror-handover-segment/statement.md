For each query, find the longest piece inside positions `l … r` that reads as its own partner when reversed.

`s` is a string of `n` lowercase letters. A string `P` of 26 letters gives each letter a **partner**: `P[0]` is the partner of `a`, `P[1]` of `b`, and so on. If `y` is the partner of `x`, then `x` is the partner of `y`. A letter may be its own partner.

A piece `t` of length `k` is a **matching handover** if for every position `i` (from `0`) the partner of `t[i]` is `t[k-1-i]`. A piece is contiguous.

**For each query `(l, r)`, return the length of the longest matching handover lying fully inside positions `l … r`.** If there is none, the answer is `0`.

Write the function `longestHandover(s, partner, queries)` (in Python and C: `longest_handover`).
