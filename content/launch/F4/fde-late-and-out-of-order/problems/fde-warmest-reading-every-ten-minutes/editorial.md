## Problem

**Print one row for each stretch of minutes, late enough to be complete and never twice.**

```text
Input
1
{"size": 10, "wait": 5, "ahead": 2, "messages": [{"id": "r1", "at": 103, "made": 103, "temp": 4}, {"id": "r2", "at": 112, "made": 112, "temp": 5}, {"id": "r3", "at": 113, "made": 108, "temp": 9}, {"id": "r4", "at": 116, "made": 116, "temp": 6}, {"id": "r5", "at": 118, "made": 104, "temp": 3}]}

Output
{"clock": [], "late": ["r5"], "open": [110], "rows": [{"count": 2, "start": 100, "warmest": 9}]}
```

Row 100 is not closed at minute 110. It waits until some box has measured at 115 or later. So r3 counts, and r5, which comes after r4, does not.

## Understand The Problem

- `made` puts a reading into its row. `at` is used for one thing only: to find a box with a wrong clock.
- A row can be closed without ever having had a reading. A message for it is late all the same.
- `wait` is a bargain with the inspector: longer means fewer late readings and a later page.

> **Note:** Show the number of late readings to the customer every week. If it grows, `wait` is too short or one truck has a weak network.

## Coming Up With The Solution

### Example 1: a warden who closes the dinner list of a hostel

Lists of 10 minutes, wait 5. Slips written at 3 and 14 are in. A slip from 8 comes now and still counts, since 14 is below 15. A slip from 15 closes the first list, and another from 9 is late.

**Why this example?** The slip written at 15 shows that the list is closed by a later slip and not by the wall clock.

### Brute force

For each message search all earlier ones for the newest `made`, and then collect every row from the whole list. It is right and slow, and it needs all messages at once.

### Optimal

Keep `newest` while you go. For any `start` the test `newest ≥ start + size + wait` tells whether the row is closed, so no list of closed rows is needed. After the last message the same test splits the rows into finished and open.

## Writing The Solution

Read the input, call `warmest_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + r log r) per case, for r rows and the extra space is O(r).

Common mistake: Believing every clock. One box set to next year closes all rows at once, and from then on every good reading is late.

**Let the events move the clock, but first check that the clock can be true.**
