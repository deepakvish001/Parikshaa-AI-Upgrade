## Problem

**Ask each store in its own time, and show its changes in ours.**

```text
Input
1
{"stores": {"Agra": [{"lot": "A-1", "bags": 40, "changed_at": "2026-12-29 13:50:10"}, {"lot": "A-2", "bags": 25, "changed_at": "2026-12-29 14:00:00"}]}, "visits": [{"store": "Agra", "served_at": "2026-12-29 14:00:00", "our_now": "2026-12-29 14:00:00"}]}

Output
{"marks": {"Agra": "2026-12-29 14:00:00"}, "visits": [{"asked": [null], "rows": [{"age_min": 9, "bags": 40, "changed_at": "2026-12-29 13:50:10", "lot": "A-1"}, {"age_min": 0, "bags": 25, "changed_at": "2026-12-29 14:00:00", "lot": "A-2"}]}]}
```

Agra's clock agrees with ours, so nothing moves. The change at 13:50:10 is 590 seconds old, and `590 // 60` is 9.

## Understand The Problem

- `served_at` and `changed_at` come from one clock, so their difference is right however wrong that clock is.
- `our_now` and `served_at` are one moment seen on two clocks. Their difference is how far the store is off.

> **Note:** Many web servers send such a time by themselves, in the `Date` header of each answer.

## Coming Up With The Solution

### Example 1: a store that is 10 minutes slow

It answers at its 08:00 while our clock shows 08:10. A lot was changed at its 07:55. The age is 5 minutes. On our clock the change was at 08:05. The next question asks from 08:00.

**Why this example?** All three results use another pair of times.

### Brute force

Work out the age with real dates and go back from our time by the same distance. It gives the same numbers and is a good check.

### Optimal

Ask with the store's own mark. Turn `served_at` and `our_now` into seconds and take the difference. For each row add it to `changed_at`, and take the age between `served_at` and `changed_at`. Save `served_at` as it came.

## Writing The Solution

Read the input, call `take_from_store`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per visit for m rows received and the extra space is O(m).

Common mistake: Saving `our_now` as the mark. With a fast store nothing is lost and the test looks good; with a slow one, lots are lost at every visit.

**Before you subtract or compare two times, ask whose clock each one is from.**
