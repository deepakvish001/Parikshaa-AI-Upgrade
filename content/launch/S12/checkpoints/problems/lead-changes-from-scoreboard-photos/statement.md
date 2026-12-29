**Find the largest number of lead changes that could have happened, given `n` photos of a scoreboard. If no counting order can show all the photos, return `-1`.**

- There are two candidates, A and B. The scoreboard starts at `0 - 0`, and every ballot adds exactly 1 vote to one side.
- Photo `i` shows `a[i]` votes for A and `b[i]` votes for B. The photos are in no particular order.
- The counting stopped at the latest photo.
- A candidate **takes the lead** when they have strictly more votes than the other.
- A **lead change** happens when a candidate takes the lead and the previous candidate to lead was the other one.
- A tie in between changes nothing. The first candidate to ever lead is not a lead change.

Write the function `maxLeadChanges(a, b)` (in Python and C: `max_lead_changes`).
