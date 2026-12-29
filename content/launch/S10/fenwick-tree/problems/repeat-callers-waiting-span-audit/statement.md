For each part of a call register, add up how long each house kept calling.

- Entry `i` of the register holds the number of the house that called. A house may call many times.
- An audit looks at entries `l` to `r`. A house's **span** there is: position of its last call in the part minus position of its first call in the part. A house with one call has span `0`.

**For every audit, find the sum of the spans of all houses in the part.**

Write the function `waitingSpan(n, log, asks)` (in Python and C: `waiting_span`) that returns the answers in the order of the audits.
