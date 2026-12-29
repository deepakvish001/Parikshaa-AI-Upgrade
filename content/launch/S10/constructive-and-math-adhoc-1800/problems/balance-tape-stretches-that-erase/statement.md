Count the neighbouring runs of the tape that can be erased completely.

The tape is a string `s` of `L` and `R`. On any string you may, as often as you like:

- delete or insert `LL` or `RR` anywhere;
- delete or insert the block `LR` written `m` times in a row, anywhere.

A **stretch** is a non-empty run of neighbouring letters. It is **erasable** if these moves can turn it into the empty string.

**Count the erasable stretches of `s`.** Stretches at different places count separately, even if they read the same.

Write the function `countErasable(s, m)` (in Python and C: `count_erasable`).
