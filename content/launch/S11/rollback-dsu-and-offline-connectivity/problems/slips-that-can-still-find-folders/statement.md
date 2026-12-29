`n` rooms are joined by `m` two-way tubes. Room `i` has subject `s_i` and number `a_i`: if `a_i > 0` it keeps `a_i` folders of that subject, if `a_i < 0` it has `-a_i` request slips for it, and `0` means nothing. A **match** is one slip and one folder of the same subject whose rooms are linked by tubes, directly or through other rooms. Every slip is counted with every such folder.

Tube `1` is taken out on day `1`, tube `2` on day `2`, and so on until day `d`; tubes `d+1` to `m` stay.

**Find the number of matches before day `1` and after each of the days `1` to `d`.**

Write the function `tallySlips(n, subject, amount, tubes, d)` (in Python and C: `tally_slips`) that returns these `d+1` numbers.
