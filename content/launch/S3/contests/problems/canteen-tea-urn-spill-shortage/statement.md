The canteen keeps tea in a big urn that can hold at most `c` cups. In the morning it already has `s` cups.

The day has `n` rounds. In round `i`, two things happen in this order:

1. The cook pours in `add[i]` cups. Whatever does not fit into the urn is **spilled**.
2. Students ask for `ask[i]` cups. They get as many as the urn has. The cups they cannot get are **missed**, and are not asked for again.

**Find the total number of cups spilled and the total number of cups missed over the whole day.**

Write the function `urnReport(c, s, add, ask)` (in Python and C: `urn_report`) that returns the two totals.
