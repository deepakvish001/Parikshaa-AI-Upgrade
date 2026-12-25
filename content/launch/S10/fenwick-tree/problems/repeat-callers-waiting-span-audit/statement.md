The complaint desk of an electricity board writes every phone call in a register. Entry `i` of the register holds the number of the house that called. One house may call many times.

An officer audits a part of the register, from entry `l` to entry `r`. For each house that appears in this part, its **span** is: (position of its last call in the part) minus (position of its first call in the part). A house with one call in the part has span `0`.

**For every audit, find the sum of the spans of all houses in the part.**

Write the function `waitingSpan(n, log, asks)` (in Python and C: `waiting_span`) that returns the answers in the order of the audits.
