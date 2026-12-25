A pilot buys coffee at the same airport cafe. She visits `n` times; visit `i` is on day `t[i]`. The days are in non-decreasing order, so she may come more than once on a day. Each visit is one cup.

The cafe gives a stamp card:

- If she has no card when she pays for a cup, she gets a new card with `1` stamp. A card opened on day `s` works on days `s` to `s + d - 1`.
- Each paid cup on a card that still works adds `1` stamp.
- If a working card already has `k` stamps, the next cup is **free**. The card is then taken back. The free cup gets no stamp and does not open a new card.
- A card that has stopped working is thrown away.

**Count how many of her cups are free.**

Write the function `freeCups(t, k, d)` (in Python and C: `free_cups`) that returns it.
