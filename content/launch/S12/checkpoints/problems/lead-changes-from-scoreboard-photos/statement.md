A panchayat election has two candidates, A and B. The hall's scoreboard starts at `0 - 0`, and every ballot opened adds exactly 1 vote to one of the two sides.

A candidate **takes the lead** when they have strictly more votes than the other. A **lead change** happens when a candidate takes the lead and the previous candidate to lead was the other one. A tie in between changes nothing. The first candidate to ever lead is not a lead change.

You have `n` photos of the scoreboard, in no particular order. Photo `i` shows `a[i]` votes for A and `b[i]` votes for B. The counting stopped at the latest photo.

**Find the largest number of lead changes that could have happened.** If no counting order can show all the photos, return `-1`.

Write the function `maxLeadChanges(a, b)` (in Python and C: `max_lead_changes`).
