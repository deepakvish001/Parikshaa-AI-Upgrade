A food court has a revolving counter: a ring with `L` places that moves one place every second. You sit at one seat and have ordered `n` plates. All of them are already on the ring.

Plate `i` is in front of your seat at second `d[i]`, and again every `L` seconds after that: `d[i] + L`, `d[i] + 2L`, and so on. Eating it takes `e[i]` seconds.

You may pick up a plate only at a second when it is in front of you **and** you are not eating. You hold one plate at a time. If you finish at second `t`, you may pick up a plate that is in front of you at second `t`. You may let any plate pass, and you choose the order.

**Find the earliest second at which you can finish all `n` plates.**

Write the function `lastBite(L, d, e)` (in Python and C: `last_bite`) that returns it.
