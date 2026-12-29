**Count the friendly blocks of neighbouring seats `l, l+1, ..., r` in a row of `n` members.**

- Member `i` has a language code `c_i`, a positive integer.
- Two members **can talk** if their codes have a common divisor greater than `1`.
- A block (a delegation) is **friendly** if every two different members in it can talk.
- A block of one member is always friendly.
- Two blocks are different if their seats differ, even when the codes look the same.

Write the function `friendlyStretches(c)` (in Python and C: `friendly_stretches`).
