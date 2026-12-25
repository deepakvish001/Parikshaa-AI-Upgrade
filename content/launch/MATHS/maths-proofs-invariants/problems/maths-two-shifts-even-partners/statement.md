A big post office has `n` sorters. Some pairs of sorters are **partners**: they check each other's bundles. The head postman wants to put every sorter into shift `0` or shift `1` so that each sorter has an **even** number of partners **in his own shift**. Zero is even, and a shift may be empty.

Partners in the other shift do not matter. Such a split always exists.

**Find one.** Any valid split is accepted.

Write the function `splitShifts(n, rows)` (in Python and C: `split_shifts`) that returns a string of `n` characters: the shift of each sorter.
