**Find the fewest seconds needed to scan all `B` books.**

- There are `m` machines. Machine `i` takes `t[i]` seconds to scan one book.
- After every `c` books in a row, a machine must **rest for `r` seconds** before its next book. The rest is not needed after its last book.
- All machines work at the same time. Each book is scanned by one machine from start to end.

Write the function `fastestCheckout(t, B, c, r)` (in Python and C: `fastest_checkout`) that returns this time.
