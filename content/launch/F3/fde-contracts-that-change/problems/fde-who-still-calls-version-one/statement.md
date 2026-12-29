Find from a call log who still calls an old API version, and which old versions can be closed.

A railway wants to close old versions of its status feed. Last year it closed one after three quiet weeks, and broke a billing job that runs once a month.

**Write `closing(log, sunsets, today)`.** All days are texts such as `"2027-03-31"`.

- `log` is a list of dicts with `day`, `caller`, `version` and `calls`, in no order. One day of a caller can be on several lines. No line is later than `today`.
- `sunsets` is a dict from each old version to its sunset date. The version may be used **up to and including** that day. Leave out versions that are not in it.

**Who still calls?** Judge each pair of a caller and an old version by the different days on which it called:

1. The **usual gap** is the longest number of days between two neighbouring call days; with only one call day it is 30.
2. The **silence** is the number of days from the last call day to `today`.
3. The pair has **stopped** if its silence is more than 7 days **and** more than twice its usual gap. Otherwise it still calls.

**Return a dict:**

- `phone`: one dict for each pair that still calls, with `caller`, `version`, `days_left` (from `today` to the sunset date, negative after it) and `calls` (the sum of its calls in the last 30 days, today being one of them). Sort by fewest `days_left`, then most `calls`, then `caller`, then `version`.
- `close`: the old versions whose sunset date is over **and** that nobody still calls, in alphabetical order.

Alphabetical, also for `caller` and `version`, means as Python compares texts: `"v10"` comes before `"v2"`.
