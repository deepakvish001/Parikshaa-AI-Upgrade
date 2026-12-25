A long road is being secured. On day `d` (days `1` to `m`) a new checkpost opens at kilometre `p_d`. All positions are different, and a checkpost stays open for ever.

A **beat request** is a stretch `[l, r]` of the road and a reach `g`. The stretch is **covered** on a day when every point of it, including points between whole kilometres, is within distance `g` of an open checkpost **that itself lies inside `[l, r]`**. Checkposts outside the stretch do not help.

**For every request, find the first day at whose end the stretch is covered, or `-1`.** Requests are independent.

Write the function `coverDays(p, requests)` (in Python and C: `cover_days`) that returns the days.
