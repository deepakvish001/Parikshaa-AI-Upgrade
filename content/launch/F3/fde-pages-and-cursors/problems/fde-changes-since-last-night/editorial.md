## Problem

**Bring over every change since the last run once, although many changes share one time.**

```text
Input
1
{"mark": {"time": "2026-11-03T18:05:00Z", "nos": ["A-7"]}, "size": 3, "objects": [{"no": "A-2", "updated_at": "2026-11-03T09:00:00Z"}, {"no": "A-7", "updated_at": "2026-11-03T18:05:00Z"}, {"no": "A-9", "updated_at": "2026-11-04T10:30:00Z"}, {"no": "A-4", "updated_at": "2026-11-04T11:00:00Z"}]}

Output
{"changed": ["A-9", "A-4"], "mark": {"nos": ["A-4"], "time": "2026-11-04T11:00:00Z"}}
```

A-2 lies before the mark and A-7 is in it. A-9 and A-4 are carried over, and the mark moves to the time of A-4.

## Understand The Problem

- "Done" is a pair, the number **and** the time.
- `skip` counts all objects seen at the current time, the done ones too.
- The mark must remember the numbers at its time, or the next run cannot tell them apart.

> **Note:** Many teams go back a few minutes on purpose and let the receiving side ignore what it has. That needs a store that takes the same change twice without harm.

## Coming Up With The Solution

### Example 1: answers of 2, and three objects B, C, D at 12:00

Asking from 11:00 brings A (11:30) and B. Now ask from 12:00 with skip 1: C and D come. Then from 12:00 with skip 3: nothing, the end.

**Why this example?** The group is cut in the middle, and the next call starts inside it.

### Brute force

A full table could simply be sorted and filtered. The server gives only small pieces, and it refuses to skip far, so the start has to move.

### Optimal

Keep `since` and `skip`. For each object, if its time differs from `since`, move `since` there and set `skip` to 0; then count it. Take it unless it is done. When its time is later than that of the new mark, begin a new mark with it, otherwise add its number.

## Writing The Solution

Read the input, call `pull_changes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per case, c changes and the extra space is O(c).

Common mistake: Asking from one second after the last time seen. It is quick and quiet, and it loses the rest of every group that was cut by a page.

**A time is not a place in a list; a time and a count inside it is.**
