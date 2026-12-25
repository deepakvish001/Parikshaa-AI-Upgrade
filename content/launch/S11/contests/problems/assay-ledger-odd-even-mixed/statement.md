A goldsmith school has `n` ornaments. Each one is either **pure** or **mixed**, and nobody knows which. Students test groups of ornaments, and every test tells only whether the number of mixed ornaments in the group is **even** (`0`) or **odd** (`1`).

The tests are written in a ledger in order. The master reads it line by line. If a line cannot be true together with the lines he has kept so far, he **strikes** it out. Otherwise he keeps it.

**After the whole ledger, give the number of struck lines, and for every ornament say what the kept lines prove:** `P` if it must be pure, `M` if it must be mixed, `?` if both are still possible.

Write the function `readLedger(n, groups, parity)` (in Python and C: `read_ledger`). Each group is a string of `n` characters; `1` means the ornament is in the group.
