A match runs from minute `0` to minute `T`. Each student can film one fixed shift. Find the fewest students needed so that a camera is filming at every moment of the match.

Student `i` is free for one **shift** `[l, r)`: from minute `l` until minute `r`, leaving at minute `r`. A picked student films the whole shift.

If one shift ends at minute `r` and another starts at the same minute `r`, there is no gap. If the next shift starts even 1 minute later, nobody films during that minute. A shift may end after minute `T`. Several students may have the same shift.

**For each match, print the fewest students that must be picked so that every moment from minute `0` to minute `T` has a camera. If no choice of students can do it, print `-1`.**

Write the function `fewestCameras(shifts, T)` (in Python and C: `fewest_cameras`) that returns this number for one match. Checking every shift again for every camera you pick is too slow when there are `5 · 10^4` shifts.
