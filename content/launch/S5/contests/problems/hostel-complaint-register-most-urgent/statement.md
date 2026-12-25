The hostel has one complaint register. Its `q` lines are in the order in which things happened, and each line is `t u g`.

- If `u > 0`, a **new complaint** is written at minute `t` with urgency `u`. Complaints are numbered `1, 2, 3, ...` in the order they are written.
- If `u = 0`, the warden comes at minute `t` and **solves one complaint**. It then leaves the register for good.

A complaint with `g = 1` is one that gets worse, like a leaking tap: its urgency **grows by 1 with every minute** after it is written. A complaint with `g = 0`, like a broken chair, keeps the same urgency.

The warden always takes the complaint whose urgency **at that minute** is the largest. Among equal ones he takes the smallest number.

**For every visit, find the number of the complaint he solves, or `-1` if none is waiting.**

Write the function `attend(q, t, u, g)` that returns these numbers in the order of the visits.
