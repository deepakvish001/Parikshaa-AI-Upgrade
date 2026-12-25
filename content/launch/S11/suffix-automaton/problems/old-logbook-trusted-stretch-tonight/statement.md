A telegraph office keeps an old logbook: one long string `s` of lowercase letters. Tonight a new message `t` came in over a noisy line.

The operator trusts a phrase only if it appears in the logbook **at least `k` times**, as a run of consecutive letters. Two appearances may overlap. A supervisor then asks `q` questions. Each question picks the part of tonight's message from position `l` to position `r`.

**For each question, find the length of the longest trusted phrase that lies fully inside that part of `t`.** A phrase is a run of consecutive letters. If no letter of the part is trusted, the answer is `0`.

Write the function `longestTrusted(s, t, k, queries)` (in Python and C: `longest_trusted`) that returns one length for each question, in order.
