## Problem

**Find the date that lies a given number of working days after an order.**

```text
Input
1
{"site": "Pune", "weekend": ["Sun"], "holidays": [{"on": "2026-11-10", "site": "Pune"}], "cutoff": "15:00", "orders": [{"id": "O-1", "at": "2026-11-02 14:20", "days": 3}, {"id": "O-2", "at": "2026-11-02 15:01", "days": 3}, {"id": "O-3", "at": "2026-11-07 09:00", "days": 1}]}

Output
["2026-11-05", "2026-11-06", "2026-11-09"]
```

One minute after 15:00 moves the second order to Tuesday, and the third order skips Sunday.

## Understand The Problem

- Day 0 is always a working day, whatever the hour of the order was.
- Each free day on the way is skipped, not only the last one.
- One list serves three countries, so its `site` must be read.

> **Note:** Holiday lists change during the year. Keep them as data that the office can edit, never in the code.

## Coming Up With The Solution

### Example 1: a furniture shop closed on Tuesdays

Thursday 10:00, 5 working days, cutoff 15:00. Day 0 is Thursday. Friday, Saturday, Sunday and Monday are 1 to 4, Tuesday is skipped, and Wednesday is the fifth.

**Why this example?** The free day lies in the middle, where adding plain days would miss it.

### Brute force

For each order write out the working days that follow and pick the right entry. Looking through the holiday list for every single day makes it slower than it has to be.

### Optimal

Collect the holidays of this site in a set. A helper answers whether a date is a working day. Find day 0 with it, then take `days` steps, each to the next working day.

## Writing The Solution

Read the input, call `promised_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h + n · d) per case, for h holidays and d days walked for an order and the extra space is O(h).

Common mistake: Counting an order of Sunday evening as late. The next working day is Monday in any case, and the hour on a free day means nothing.

**Ask one question about each day, "is it a working day here?", and walk.**
