A court calendar has the days `1..T`. There are `n` requested hearings. Hearing `i` needs the courtroom on every day from `l[i]` to `r[i]`, both included. Only one hearing can use the room on a day.

A **window** is a block of days `x..y` with `1 ≤ x ≤ y ≤ T`. The **load** of a window is the largest number of hearings that lie completely inside it and can all be held, no two on the same day.

**Add up the load over all `T·(T+1)/2` windows.** Print the sum modulo `1000000007`.

Write the function `totalHearings(T, l, r)` (in Python and C: `total_hearings`).
