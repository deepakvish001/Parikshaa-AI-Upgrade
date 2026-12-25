`n` members of parliament sit in one long row. Member `i` has a language code `c_i`, a positive integer. Two members **can talk** if their codes have a common divisor greater than `1`.

A delegation is a block of neighbouring seats `l, l+1, ..., r`. It is **friendly** if every two different members in it can talk. A delegation of one member is always friendly.

**Count the friendly delegations.** Two delegations are different if their seats differ, even when the codes look the same.

Write the function `friendlyStretches(c)` (in Python and C: `friendly_stretches`).
