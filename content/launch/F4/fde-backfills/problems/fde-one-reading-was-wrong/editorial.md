## Problem

**Find the smallest set of days whose use or report can be different after the corrections.**

```text
Input
1
{"readings": {"AP-1": {"2025-06-01": 100, "2025-06-06": 150, "2025-06-11": 190, "2025-06-16": 260, "2025-06-21": 300}}, "corrections": [{"meter": "AP-1", "day": "2025-06-11", "kwh": 170}], "window": 3, "last": "2025-06-30"}

Output
{"report": [["2025-06-07", "2025-06-18"]], "use": {"AP-1": [["2025-06-07", "2025-06-16"]]}}
```

In sample 1 the reading of 11 June lies between those of 6 and 16 June, so ten days of use change. The window of 3 days adds two reports.

## Understand The Problem

- A reading works in two directions: it ends one stretch and begins the next.
- An added reading has its neighbours in the new table, a removed one had them in the old table.
- The report's reach goes only forwards, because a report looks back.

> **Note:** Showing these ranges to the customer before the night is a good habit; they often know of one more wrong row.

## Coming Up With The Solution

### Example 1: a reading written under the wrong day

Readings on days 1, 10 and 20; the one of day 10 belongs to day 14. In the old table day 10 reached days 2 to 20. In the new table day 14 reaches days 2 to 20 as well. So the use of 2 to 20 runs again, and with a window of 2 the reports of 2 to 21.

**Why this example?** One moved reading is two corrections, and both tables are needed.

### Brute force

For each meter and day find the two readings in both tables and compare them, then check the window of every report. This is the definition, and with many meters and years it takes long.

### Optimal

Work out the days whose reading differs between the tables. In each table where such a day stands, take the range from the reading before and the range to the reading after. Join them for each meter. For the reports, make every range longer by `window - 1`, stop at `last`, and join again.

## Writing The Solution

Read the input, call `run_again`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case, n readings and corrections and the extra space is O(n).

Common mistake: Running only the corrected day again, or only the days after it. The days before it were shared out with the wrong number too.

**Follow the row to everything that reads it, before the correction and after it.**
