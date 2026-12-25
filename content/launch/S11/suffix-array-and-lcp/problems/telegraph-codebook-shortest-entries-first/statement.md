An old telegraph office has one long message `s` of lowercase letters. The clerk makes a numbered codebook from it.

The codebook lists every **different** non-empty block of neighbouring letters of `s`, once each. Shorter blocks come first. Blocks of the same length are in dictionary order. The first entry has number `1`.

The clerk gets `q` numbers. For each number `k`, **find where entry `k` first appears in `s`, and how long it is.** Give the smallest starting place (places are counted from `1`). If the codebook has fewer than `k` entries, the answer for that number is `-1`.

Write the function `lookUp(s, ks)` (in Python and C: `look_up`) that returns one answer for each number, in the same order.
