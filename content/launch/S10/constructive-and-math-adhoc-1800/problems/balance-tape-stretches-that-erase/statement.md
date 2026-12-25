A balance in the mandi prints a tape: `L` each time the left pan goes down and `R` each time the right pan does. The tape is a string `s`.

The inspector says some patterns mean nothing. On any string you may, as often as you like:

- delete or insert `LL` or `RR` anywhere;
- delete or insert the block `LR` written `m` times in a row, anywhere.

A **stretch** is a non-empty run of neighbouring letters of the tape. It is **erasable** if these moves can turn it into the empty string.

**Count the erasable stretches of `s`.** Stretches at different places are counted separately, even if they read the same.

Write the function `countErasable(s, m)` (in Python and C: `count_erasable`).
