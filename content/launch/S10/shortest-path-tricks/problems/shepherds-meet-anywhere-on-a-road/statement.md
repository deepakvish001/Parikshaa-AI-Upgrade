`k` shepherds want to meet. **Find the earliest minute by which all of them can be together at one place**, and **return twice that minute**. It may end in one half, so twice the minute is always a whole number. If they cannot all be at one place, the answer is `-1`.

- Shepherd `i` lives in village `s_i` and can leave home only at minute `r_i`.
- Roads can be walked in both directions, and every shepherd walks one unit of length in one minute.
- The meeting place may be **any point on the roads**: a village, or a spot in the middle of a road.
- Everyone takes the quickest way there. A shepherd who comes early waits.

Write the function `earliestMeeting(n, roads, shepherds)` (in Python and C: `earliest_meeting`) that returns this doubled minute.
