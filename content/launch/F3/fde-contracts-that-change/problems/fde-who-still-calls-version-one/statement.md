A freight railway wants to close the old versions of its status feed. Each old version has a sunset date, and all customers got a letter. Last year the railway closed a version on its date because "nobody had called for three weeks". On the first of the month a cement company's billing job, which runs once a month, found the door shut. This time the railway wants to look at the call log.

**Write `closing(log, sunsets, today)`.**

- `log` is a list of dicts with `day`, `caller`, `version` and `calls`. The lines are in no order, and one day of a caller can be on several lines, one from each server.
- `sunsets` is a dict from each old version to its sunset date. The version may be used **up to and including** that day. Versions that are not in it are not old: leave them out.
- All days are texts such as `"2027-03-31"`. No line is later than `today`.

**Who still calls?** Judge each pair of a caller and an old version on its own, by the different days on which it called:

- the **usual gap** is the longest number of days between two neighbouring call days; with only one call day it is 30;
- the **silence** is the number of days from the last call day to `today`;
- the pair has **stopped** if its silence is more than 7 days **and** more than twice its usual gap. Otherwise it still calls.

Return a dict:

- `phone`: one dict for each pair that still calls, with `caller`, `version`, `days_left` (from `today` to the sunset date, negative after it) and `calls` (the sum of its calls in the last 30 days, today being one of them). Sort it: fewest `days_left` first, then most `calls`, then `caller`, then `version`, both in alphabetical order.
- `close`: the versions that can be closed today, in alphabetical order: the sunset date is over **and** nobody still calls.

Alphabetical means as Python compares texts: `"v10"` comes before `"v2"`.
