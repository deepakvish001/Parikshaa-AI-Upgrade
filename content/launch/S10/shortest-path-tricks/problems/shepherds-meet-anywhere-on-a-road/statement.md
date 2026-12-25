`k` shepherds live in mountain villages and want to meet. Shepherd `i` lives in village `s_i` and can leave home only at minute `r_i`, after the milking is done. Roads can be walked in both directions, and every shepherd walks one unit of length in one minute.

The meeting place may be **any point on the roads**: a village, or a spot in the middle of a road. Everyone takes the quickest way there. A shepherd who comes early waits.

**Find the earliest minute by which all shepherds can be together at one place.** This minute may end in one half, so **return twice the minute**, which is always a whole number. If they cannot all be at one place, the answer is `-1`.

Write the function `earliestMeeting(n, roads, shepherds)` (in Python and C: `earliest_meeting`) that returns this doubled minute.
