You have a logbook string `s` and a new message `t`. A phrase (a run of consecutive letters) is **trusted** if it appears in `s` **at least `k` times**; two appearances may overlap. Each of `q` questions picks the part of `t` from position `l` to position `r`.

**For each question, find the length of the longest trusted phrase that lies fully inside that part of `t`.** If no letter of the part is trusted, the answer is `0`.

Write the function `longestTrusted(s, t, k, queries)` (in Python and C: `longest_trusted`) that returns one length for each question, in order.
