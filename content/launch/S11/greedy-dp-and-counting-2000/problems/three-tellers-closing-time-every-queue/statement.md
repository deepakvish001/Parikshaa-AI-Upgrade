A bank has three tellers, all free at minute `0`. `n` customers stand in one queue. The customer at the front always goes to the teller who is **free first** (if several, any one of them). Each customer needs a whole number of minutes from `1` to `m`.

The **closing time** is the minute at which the last customer is done.

There are `m^n` possible queues. **Add up the closing time over all of them.** Print the sum modulo `1000000007`.

Write the function `totalClosing(n, m)` (in Python and C: `total_closing`).
