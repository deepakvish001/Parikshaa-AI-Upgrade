The museum annexe has `n` rooms joined by `m` pneumatic message tubes. A tube carries messages both ways. Room `i` deals with one subject `s_i` and has a number `a_i`: if `a_i > 0` the room keeps `a_i` folders of that subject, if `a_i < 0` it has `-a_i` request slips asking for that subject, and `0` means it has nothing.

A **match** is one slip and one folder of the same subject whose rooms are linked by tubes, directly or through other rooms. Every slip is counted with every such folder.

The workmen take out tube `1` on day `1`, tube `2` on day `2`, and so on until day `d`. Tubes `d+1` to `m` stay.

**Find the number of matches before day `1` and after each of the days `1` to `d`.**

Write the function `tallySlips(n, subject, amount, tubes, d)` (in Python and C: `tally_slips`) that returns these `d+1` numbers.
