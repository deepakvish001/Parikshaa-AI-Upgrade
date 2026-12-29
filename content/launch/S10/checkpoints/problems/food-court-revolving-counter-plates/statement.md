Find the earliest second at which you can finish all `n` plates on a revolving counter.

- The ring has `L` places and moves one place every second. All plates are already on it.
- Plate `i` is in front of you at second `d[i]`, and again every `L` seconds: `d[i] + L`, `d[i] + 2L`, ... Eating it takes `e[i]` seconds.
- You may pick a plate only when it is in front of you **and** you are not eating. One plate at a time. Finishing at second `t`, you may pick one in front at `t`.
- You may let any plate pass, and you choose the order.

**Find the earliest second at which you finish all plates.**

Write the function `lastBite(L, d, e)` (in Python and C: `last_bite`) that returns it.
