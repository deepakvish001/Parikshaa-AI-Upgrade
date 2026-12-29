## Problem

**Repair the hourly program so that an outage or a full queue loses nothing and repeats nothing.**

```text
Input
1
{"size": 2, "changes": [{"lot": "ON-1", "bags": 40, "changed_at": 3}, {"lot": "ON-2", "bags": 25, "changed_at": 5}, {"lot": "PO-7", "bags": 90, "changed_at": 8}], "runs": [{"now": 9, "portal": ["down"]}, {"now": 9, "portal": []}]}

Output
[{"mark": 0, "stored": []}, {"mark": 8, "stored": [3, 5, 8]}]
```

The old program saved 5 before the first write failed. The next run asked for changes after 5 and got only the one of time 8. After the repair the notebook stays at 0.

## Understand The Problem

- The notebook says "all up to this time is stored". A wrong time there makes no noise: every later run looks healthy.
- `write` can succeed and still leave out the end of the batch.

> **Note:** If the program stops between the write and the save, a batch goes twice. That is the lesser evil, and a portal that stores by lot number does not mind.

## Coming Up With The Solution

### Example 1: a batch of three when the portal has room for one

The times are 4, 6 and 9. The portal returns 1. The last stored change has time 4, so the notebook gets 4, and the run ends. An hour later the source gives 6 and 9.

**Why this example?** It shows that the mark follows the portal's count, not our batch.

### Brute force

Count from the front how many changes the portal has stored. The notebook's time is always the time of the last of them. This checks the answer, but a real program cannot see the portal's future.

### Optimal

Swap the two lines: first write, then save. Save the time of change number `stored`, only when `stored` is above 0, and return when fewer were stored than sent.

## Writing The Solution

Read the input, call `send_changes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per run and the extra space is O(n).

Common mistake: Writing `batch[stored - 1]` without looking at 0. In Python index `-1` is the last item, so a full queue loses the whole batch.

**First the work, then the mark.**
