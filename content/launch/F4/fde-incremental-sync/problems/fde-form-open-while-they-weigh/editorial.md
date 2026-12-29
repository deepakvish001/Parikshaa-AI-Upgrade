## Problem

**Read a window before the mark again and send only the newest entry of each lot that the portal lacks.**

```text
Input
1
{"overlap": 30, "mark": 0, "portal": {}, "entries": [{"lot": "P1", "rev": 1, "opened_at": 5, "bags": 80, "saved_at": 9}, {"lot": "P3", "rev": 1, "opened_at": 18, "bags": 40, "saved_at": 19}, {"lot": "P2", "rev": 1, "opened_at": 8, "bags": 30, "saved_at": 36}], "runs": [20, 40]}

Output
[{"mark": 18, "put": [["P1", 1, 80], ["P3", 1, 40]]}, {"mark": 18, "put": [["P2", 1, 30]]}]
```

The first run ends with the mark 18. The form of P2, opened at 8, is saved at 36. The second run reads from -12, asks the portal for P1, P2 and P3, and puts only P2.

## Understand The Problem

- `opened_at` decides what is in the window. `rev` decides what is true.
- Reading twice is harmless here, because the portal's own revisions show what has arrived.

> **Note:** The overlap rests on a promise. A form left open over lunch still slips through, so many teams also compare everything once a week.

## Coming Up With The Solution

### Example 1: an overlap of 10 and a mark of 50

The window begins at 40. It holds rev 4 opened at 47 and rev 5 opened at 42, both of lot P6. The portal holds rev 4. Rev 5 is put, and the mark stays 50.

**Why this example?** The higher revision has the earlier time here.

### Brute force

Compare each entry of the window with every other one. It is right, but slow when the window is long.

### Optimal

Walk through the window once. Keep in a dict, for each lot, the entry with the highest `rev`, and raise the mark when a later `opened_at` comes. Then ask `portal.revs` once for all these lots, and put an entry only if its `rev` is higher than what the portal holds, where an unknown lot counts as 0.

## Writing The Solution

Read the input, call `send_with_overlap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per run for m entries in the window and the extra space is O(m).

Common mistake: Choosing the entry with the latest `opened_at`. It is right on most days, until two clerks work on one lot.

**Overlap so that nothing is lost, compare revisions so that nothing repeats.**
