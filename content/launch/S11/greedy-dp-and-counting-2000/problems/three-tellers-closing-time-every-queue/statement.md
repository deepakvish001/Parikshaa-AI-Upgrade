A bank has three tellers. In the morning `n` customers stand in one queue, and all tellers are free at minute `0`. The customer at the front always goes to the teller who is **free first** (if several are free together, to any one of them). Each customer needs a whole number of minutes from `1` to `m`.

The **closing time** is the minute at which the last customer is done.

Every customer can need any time from `1` to `m`, so there are `m^n` possible queues. **Add up the closing time over all of them.** Print the sum modulo `1000000007`.

Write the function `totalClosing(n, m)` (in Python and C: `total_closing`).
