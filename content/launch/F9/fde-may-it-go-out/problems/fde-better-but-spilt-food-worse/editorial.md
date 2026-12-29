## Problem

**Find the kinds of complaint for which the new sorter is worse, even when it is better over all.**

```text
Input
1
[{"kind": "late", "old_ok": false, "new_ok": true}, {"kind": "late", "old_ok": false, "new_ok": true}, {"kind": "late", "old_ok": true, "new_ok": true}, {"kind": "spilt", "old_ok": true, "new_ok": false}, {"kind": "spilt", "old_ok": true, "new_ok": true}]

Output
{"new": 4, "of": 5, "old": 3, "overall": "better", "worse_kinds": [["spilt", 1, 2]]}
```

Late complaints gained two and spilt food lost one of its two, so the total is better and one kind is still named.

## Understand The Problem

- The total is a mean in which big kinds speak loudest.
- `lost` is a difference: what was mended in a kind makes up for what broke there.
- The order goes by share, because a kind with 8 complaints and one with 800 must be comparable.

> **Note:** Which loss is bearable is for the customer to say. Bring the list, and do not decide alone that spilt food is a small matter.

## Coming Up With The Solution

### Example 1: two queues

Late has 8 complaints and falls from 8 right to 6. Spilt has 2 and falls from 2 to 1. Late lost 2 of 8, a quarter; spilt lost 1 of 2, a half. Spilt stands first although it lost fewer complaints.

**Why this example?** It shows why the share decides the order.

### Brute force

Collect the kinds and count again through all rows for each of them. With 1000 rows and ten kinds that is ten walks; it is right, only repeated.

### Optimal

Keep three counters for each kind and fill them in one walk. The totals are the sums of the counters. Keep the kinds with fewer right answers than before, and sort them by the share lost, then by name.

## Writing The Solution

Read the input, call `who_lost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k log k) per case and the extra space is O(k).

Common mistake: Looking at the kinds only when the total went down. The harmful case is exactly the other one: the total goes up and nobody looks.

**Never report a mean without the kind that paid for it.**
