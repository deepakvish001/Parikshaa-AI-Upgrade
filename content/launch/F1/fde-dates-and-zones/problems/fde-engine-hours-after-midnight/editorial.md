## Problem

**Share engine runs out between the days on each site's own clock.**

```text
Input
1
{"offsets": {"Pune": 330, "Dubai": 240}, "now": "2026-03-05T00:00Z", "runs": [{"site": "Pune", "start": "2026-03-01T20:00Z", "end": "2026-03-01T21:30Z"}, {"site": "Dubai", "start": "2026-03-01T08:00Z", "end": "2026-03-01T09:00Z"}, {"site": "Pune", "start": "2026-03-01T06:00Z", "end": "2026-03-01T06:45Z"}]}

Output
[{"day": "2026-03-01", "minutes": 60, "site": "Dubai"}, {"day": "2026-03-01", "minutes": 45, "site": "Pune"}, {"day": "2026-03-02", "minutes": 90, "site": "Pune"}]
```

The run at 20:00 UTC happens at 01:30 in Pune, so its 90 minutes go to the next day.

## Understand The Problem

- The day is the site's day, never the date written in the UTC text.
- An offset can hold half hours: 330 minutes, not 5 hours.
- A run may touch many days.

> **Note:** India, Dubai and Singapore never change their clocks, so one number is enough. For places with summer time use zone names from a library.

## Coming Up With The Solution

### Example 1: a night bus company

Offset 330, a run from 17:00 to 20:00 UTC. On the site that is 22:30 to 01:30. The next midnight is 90 minutes away, so 90 minutes go to the first day and 90 to the second.

**Why this example?** In UTC this run lies inside one day, and still it is cut.

### Brute force

For each run test all the days around it and measure the common part. It is safe, but it looks at a dozen days for a run of one hour.

### Optimal

Add the offset to both ends. While the start is before the end, take the nearer of the next midnight and the end, add the minutes to the start's day, and move the start there.

## Writing The Solution

Read the input, call `engine_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d + k log k) per case, for runs of d days and k rows and the extra space is O(k).

Common mistake: Taking the first ten letters of the UTC time as the day. For Pune everything between 18:30 and 24:00 UTC then lands on the day before.

**Change the clock first and cut the days afterwards.**
