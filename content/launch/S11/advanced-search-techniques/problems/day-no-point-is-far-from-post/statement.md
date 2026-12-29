On day `d` (days `1` to `m`) a new checkpost opens at kilometre `p_d` of a road. All positions are different, and a checkpost stays open for ever.

A request is a stretch `[l, r]` and a reach `g`. The stretch is **covered** on a day when every point of it, including points between whole kilometres, is within distance `g` of an open checkpost **that itself lies inside `[l, r]`**. Checkposts outside the stretch do not help.

**For every request, find the first day at whose end the stretch is covered, or `-1`.** Requests are independent.

Write the function `coverDays(p, requests)` (in Python and C: `cover_days`) that returns the days.
