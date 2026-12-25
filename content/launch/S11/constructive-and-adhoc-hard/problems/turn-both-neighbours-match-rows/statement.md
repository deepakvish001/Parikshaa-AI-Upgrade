A carpenter has `n` boards standing in a row. Each board shows its stamped side (`1`) or its plain side (`0`). The row shows the string `s`, and the buyer wants it to show the string `t`.

The rack allows only one kind of action: **pick a board `i` that is not at an end and shows `1`, and turn over both its neighbours** `i−1` and `i+1`. Board `i` itself does not change.

**Give a list of picks that changes `s` into `t`, or say that no list can.** The list need not be the shortest, but it may have at most `200000` picks. Any such list is accepted.

Write the function `matchRows(s, t)` (in Python and C: `match_rows`) that returns the picked places in order, or nothing (in Python `None`, in C `-1`) if it cannot be done. In C it writes them into `picks` and returns how many there are.
