The inter-school cricket final in Raipur is shown live on the local cable channel. The match runs from minute `0` to minute `T`. At every moment in between, at least one camera must be filming.

The school media club has `n` students who can hold a camera. Student `i` is free for one **shift** `[l, r)`: from minute `l` until minute `r`. At minute `r` the student leaves. A student who is picked films the whole shift.

If one shift ends at minute `r` and another starts at the same minute `r`, the handover is smooth: there is no moment without a camera. But if the next shift starts even 1 minute later, nobody films during that minute.

A shift may end after minute `T`; that is fine. Several students may have the same shift.

**For each match, print the fewest students that must be picked so that every moment from minute `0` to minute `T` has a camera. If no choice of students can do it, print `-1`.**

Write the function `fewestCameras(shifts, T)` (in Python and C: `fewest_cameras`) that returns this number for one match. Checking every shift again for every camera you pick is too slow when there are `5 · 10^4` shifts.
