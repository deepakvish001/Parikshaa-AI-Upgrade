From a message `s` of lowercase letters, a codebook lists every **different** non-empty block of neighbouring letters once. Shorter blocks come first; blocks of the same length are in dictionary order. The first entry has number `1`.

**For each of `q` numbers `k`, find where entry `k` first appears in `s`, and how long it is.** Give the smallest starting place (places are counted from `1`). If the codebook has fewer than `k` entries, the answer is `-1`.

Write the function `lookUp(s, ks)` (in Python and C: `look_up`) that returns one answer for each number, in the same order.
