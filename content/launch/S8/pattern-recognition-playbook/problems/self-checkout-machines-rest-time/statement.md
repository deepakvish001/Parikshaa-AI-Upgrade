A library has `m` self-checkout machines. Machine `i` takes `t[i]` seconds to scan one book. After every `c` books in a row, a machine must **rest for `r` seconds** before its next book. The rest is not needed after its last book.

There are `B` books waiting. All machines work at the same time, each book goes to one machine, and a book is scanned by one machine from start to end.

**Find the fewest seconds needed to scan all `B` books.**

Write the function `fastestCheckout(t, B, c, r)` (in Python and C: `fastest_checkout`) that returns this time.
