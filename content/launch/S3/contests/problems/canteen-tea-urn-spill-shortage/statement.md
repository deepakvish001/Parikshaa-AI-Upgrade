A tea urn holds at most `c` cups and has `s` cups in the morning. **Find the total number of cups spilled and the total number of cups missed over the whole day.**

The day has `n` rounds. In round `i`, two things happen in this order:

1. `add[i]` cups are poured in. Whatever does not fit into the urn is **spilled**.
2. Students ask for `ask[i]` cups. They get as many as the urn has. The cups they cannot get are **missed**, and are not asked for again.

Write the function `urnReport(c, s, add, ask)` (in Python and C: `urn_report`) that returns the two totals.
