## Problem

**Put one new booking into an ordered timetable and merge every slot it touches.**

```text
Input   Output
5       4
1 2     1 2
4 6     4 11
8 11    14 15
14 15   18 20
18 20
5 9
```

Slot 1 to 2 ends before minute 5, so it stays. Slot 4 to 6 shares minutes with the booking, and so does 8 to 11. All of them become 4 to 11. The slots 14 to 15 and 18 to 20 start later.

## Understand The Problem

- The old slots are in order and never share a minute.
- Both end minutes are included, so equal ends mean an overlap.
- The merged slot can be wider than the new booking.
- With no old slots the answer is the booking alone.

> **Note:** The list is already ordered. Adding the booking and sorting again would work, but it throws that away.

## Coming Up With The Solution

### Example 1: a booking that stretches in both directions

Take slots 2-5, 7-8, 12-16 and a booking 4-12. Slot 2-5 does not end before 4, and it starts before 12, so the booking becomes 2-12. Slot 7-8 is inside it. Slot 12-16 starts exactly at 12, so the booking becomes 2-16. The result is the single slot 2-16.

**Why this example?** The start comes from an old slot, the end from another one, and one touch happens only at a single minute.

### Brute force

Add the booking to the list and repeat: find any two slots that share a minute and replace them by one. Each search looks at all pairs, which for 40000 slots is about 800 million comparisons.

### Optimal

The slots split into three blocks. First come the slots with `b < s`: copy them. Next come the slots with `a <= e`: each one touches the booking, so set `s = min(s, a)` and `e = max(e, b)`. The end `e` may grow, and the loop then uses the new value. Append `[s, e]`, and copy everything left. Each slot is read once.

## Writing The Solution

Read the input, call `addBooking`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-slot-into-bay-timetabl-run]]

The time complexity is O(n) and the extra space is O(n) for the answer.

Common mistake: writing `a < e` in the middle loop. A slot that shares only the last minute then stays separate.

**In a sorted list, the slots that overlap a new one always sit together in one block.**
