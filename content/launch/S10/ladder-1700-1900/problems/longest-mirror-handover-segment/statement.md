A crew log is a string `s` of `n` lowercase letters, one duty code per flight. The rule book gives each letter a **partner**: a string `P` of 26 letters where `P[0]` is the partner of `a`, `P[1]` of `b`, and so on. If `y` is the partner of `x`, then `x` is the partner of `y`. A letter may be its own partner.

A piece `t` of the log, of length `k`, is a **matching handover** if for every position `i` (from `0`) the partner of `t[i]` is `t[k-1-i]`.

**For each query `(l, r)`, find the length of the longest matching handover that lies fully inside positions `l … r`.** A piece is contiguous. If there is none, the answer is `0`.

Write the function `longestHandover(s, partner, queries)` (in Python and C: `longest_handover`) that returns one length per query.
