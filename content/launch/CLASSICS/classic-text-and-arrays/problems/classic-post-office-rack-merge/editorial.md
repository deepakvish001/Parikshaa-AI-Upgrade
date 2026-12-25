## Problem

**Merge a sorted bundle into a sorted rack that has empty slots at its end.**

```text
Input    Output
3 3      1 2 5 6 9 10
2 5 9
1 6 10
```

The six numbers 2, 5, 9, 1, 6 and 10 in sorted order are 1, 2, 5, 6, 9 and 10.

## Understand The Problem

- The rack array has room for all `m + n` parcels.
- Only its first `m` values are real parcels at the start.
- The answer must be in the rack array itself.

> **Note:** The empty slots are at the end, so that is the safe place to start writing.

## Coming Up With The Solution

### Example 1: two parcels on the rack and two arriving

Take the rack 3, 8 with two empty slots and the bundle 1, 5. The last slot gets 8, the next gets 5, then 3, and last 1. The rack reads 1, 3, 5, 8.

**Why this example?** The numbers from both lists take turns, so both fingers move.

### Brute force

Copy the bundle into the empty slots and sort the whole rack. It works, but it ignores that both lists are already sorted and costs O((m + n) log(m + n)).

### Optimal

The largest parcel is at the end of one of the two lists, and it goes to the last slot. Keep one index on each list and one on the slot, and always place the larger value. The slot index stays ahead of the rack index while the bundle still has parcels, so nothing unread is lost. When the bundle is used up, the rest of the rack is already in place. This takes O(m + n) time and O(1) extra memory.

## Writing The Solution

Read the input, call `mergeBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-rack-merge-run]]

The time complexity is O(m + n) and the extra space is O(1).

Common mistake: stopping when the rack parcels are used up and leaving small bundle parcels behind.

**When the free room is at the end, fill from the end.**
