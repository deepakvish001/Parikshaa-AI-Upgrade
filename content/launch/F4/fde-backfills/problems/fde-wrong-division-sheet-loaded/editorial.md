## Problem

**Say which rows must change so that the table forgets the bad batches and nothing else.**

```text
Input
1
{"log": [{"batch": "B-30", "meter": "KN-1", "day": "2025-01-28", "old": null, "new": 40}, {"batch": "B-31", "meter": "KN-1", "day": "2025-01-28", "old": 40, "new": 900}, {"batch": "B-31", "meter": "KN-7", "day": "2025-01-28", "old": null, "new": 655}, {"batch": "B-32", "meter": "KN-2", "day": "2025-01-28", "old": 71, "new": 74}], "bad": ["B-31"]}

Output
{"leave": [], "put": [["KN-1", "2025-01-28", 40]], "remove": [["KN-7", "2025-01-28"]]}
```

In sample 1, KN-1 goes back to 40, the reading before the bad load. The row of KN-7 exists only because of that load, so it is removed.

## Understand The Problem

- `old` is the reading before one write, not the reading before the whole batch.
- `None` means that there is no row; `0` is a real reading of a new meter.
- Rows of good batches alone are not mentioned at all.

> **Note:** The undo should itself be written as a new batch, so that it can be looked up and undone.

## Coming Up With The Solution

### Example 1: a meter with four writes

KN-9 stands at 10. B-31 writes 50, `hand` writes 12, B-31 writes 51 and then 52. With B-31 bad, the only good write is 12. The row now shows 52, so the answer is to put 12. The value 10 from before the log no longer matters.

**Why this example?** Three wrong candidates, 10, 50 and 51, stand beside the right one.

### Brute force

Work out the table before the log, replay all writes once, replay them again without the bad batches, and compare the two. This is the definition itself, but it builds both tables completely, also for rows that no bad batch touched.

### Optimal

Group the log by meter and day, in order. For a group with a bad write, take the `new` of the last good write, or the `old` of the first entry when there is none. Compare that with the `new` of the last entry and choose the list.

## Writing The Solution

Read the input, call `undo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Walking through the bad writes and putting back each `old`. When two of them hit the same row, the last `old` is a value of the bad load itself.

**Do not step backwards; ask what the good writes alone would have left.**
