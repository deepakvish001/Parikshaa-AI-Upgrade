## Problem

**Send each change once although a run can end in the middle of a minute that is still being filled.**

```text
Input
1
{"runs": [[{"lot": "L1", "bags": 40, "changed_at": "2026-12-29 13:50"}, {"lot": "L2", "bags": 25, "changed_at": "2026-12-29 14:05"}], [{"lot": "L3", "bags": 30, "changed_at": "2026-12-29 14:07"}], []]}

Output
[{"sent": [["L1", "2026-12-29 13:50", 40], ["L2", "2026-12-29 14:05", 25]], "state": {"at": "2026-12-29 14:05", "sent": ["L2"]}}, {"sent": [["L3", "2026-12-29 14:07", 30]], "state": {"at": "2026-12-29 14:07", "sent": ["L3"]}}, {"sent": [], "state": {"at": "2026-12-29 14:07", "sent": ["L3"]}}]
```

Run 1 ends at 14:05 with L2 in `sent`. Run 2 asks from 14:05, gets L2 and L3, and sends only L3. Then the minute is 14:07 and the name L2 is dropped.

## Understand The Problem

- `at` alone cannot say how much of that minute was seen. `sent` says it.
- The pair of lot and minute names a change. The lot alone does not.

> **Note:** With times to the second or the millisecond this happens less often, not never. A bulk entry writes hundreds of rows in one instant.

## Coming Up With The Solution

### Example 1: three runs in the minute 09:30

Run 1 sends A, and the state is 09:30 with A. Run 2 gets A and B and sends B; the state must be A and B. Run 3 gets A, B and C and sends C.

**Why this example?** If run 2 had kept only B, run 3 would send A again.

### Brute force

Keep a list of all changes ever sent and compare. It is right, but this list grows for ever.

### Optimal

Ask from `at`. Keep a row if its minute is later, or if its lot is not in `sent`. The new `at` is the largest minute among the kept rows. The new `sent` is their lots of that minute, together with the old names if the minute is still the same.

## Writing The Solution

Read the input, call `new_changes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per run for m rows received and the extra space is O(m).

Common mistake: Asking for rows later than `at`. It works in every quiet test and loses lots only when a run falls into a busy minute.

**At the edge, ask again and take out what you know; never step over it.**
