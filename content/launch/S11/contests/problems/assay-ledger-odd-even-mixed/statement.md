Read a ledger of group tests on `n` ornaments, and find what it proves about each one.

- Each ornament is either **pure** or **mixed**, and which is unknown.
- A test names a group and tells only whether the number of mixed ornaments in it is **even** (`0`) or **odd** (`1`).
- Read the ledger line by line, in order. If a line cannot be true together with the lines kept so far, **strike** it out. Otherwise keep it.

**After the whole ledger, give the number of struck lines, and for every ornament say what the kept lines prove:** `P` if it must be pure, `M` if it must be mixed, `?` if both are still possible.

Write the function `readLedger(n, groups, parity)` (in Python and C: `read_ledger`). Each group is a string of `n` characters; `1` means the ornament is in the group.
