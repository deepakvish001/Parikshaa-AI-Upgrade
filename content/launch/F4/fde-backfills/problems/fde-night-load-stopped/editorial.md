## Problem

**Copy a period in chunks so that a stopped program goes on where it was, without a gap.**

```text
Input
1
{"first": "2024-02-26", "last": "2024-03-04", "readings": {"2024-02-26": 510, "2024-02-27": 522, "2024-02-29": 540, "2024-03-01": 551, "2024-03-02": 560, "2024-03-04": 583}, "nights": [{"days": 4, "power": 3}, {"days": 4, "power": null}]}

Output
{"asked": [["2024-02-26", "2024-02-29"], ["2024-03-01", "2024-03-04"]], "missing": []}
```

The first night of sample 1 has power for three calls, exactly one chunk. The saved day is 1 March, and the second night begins there.

## Understand The Problem

- A chunk is finished only when all three calls worked.
- `asked` shows whether finished days were fetched again.
- `missing` shows days that the program believes it has copied and has not.

> **Note:** This works because writing a reading twice leaves the same table.

## Coming Up With The Solution

### Example 1: six days, first with chunks of 2, then of 3

Night 1 has power for four calls. It copies 1 and 2 June and saves 3 June. It fetches 3 and 4 June, and the power goes at the write. Night 2 reads 3 June and fetches 3 to 5 June, writes, saves 6 June, and copies the last day.

**Why this example?** The half done chunk is simply done again, in the new size.

### Brute force

Simulate all nights with a counter of the power left. That needs the future, which the real program does not know, but it shows clearly which chunks get their three calls.

### Optimal

Read the saved day, or take the first day. While it is not after the last day: work out the chunk's end, fetch, write, and save the day after the end. Between nights only that one text is kept.

## Writing The Solution

Read the input, call `fill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) per case, d days and the extra space is O(1) kept between nights.

Common mistake: Saving the number of the chunk. It works for weeks, until somebody makes the chunks smaller to be gentle with the board's server, and days are skipped or copied again.

**Write first, save the place afterwards, and let the place be a day.**
