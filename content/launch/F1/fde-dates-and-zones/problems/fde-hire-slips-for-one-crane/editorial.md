## Problem

**Join a crane's slips into hires, price them without the broken days, and find the money to give back.**

```text
Input
1
{"slips": [{"crane": "TC-04", "from": "2026-06-01", "to": "2026-06-04", "paid": 2000000}, {"crane": "TC-04", "from": "2026-06-03", "to": "2026-06-06", "paid": 2000000}], "breakdowns": [{"crane": "TC-04", "from": "2026-06-05", "to": "2026-06-05"}], "rates": {"TC-04": {"day": 500000, "long_day": 400000}}, "long": 7, "as_of": "2026-06-30"}

Output
[{"back": 1500000, "crane": "TC-04", "hires": [{"from": "2026-06-01", "paid_days": 5, "paise": 2500000, "to": "2026-06-06"}]}]
```

Eight slip days are only six real days, and one of them was a broken day.

## Understand The Problem

- Both ends of each period count, so the length is the difference plus one.
- Slips on neighbouring days are one hire, and that can bring the long rate.
- Broken days lower the price, never the length.

> **Note:** Show the builder the joined hires beside the old slips. A total alone starts the next quarrel.

## Coming Up With The Solution

### Example 1: a hostel room booked with several slips

Slips 1 to 5, 6 to 8 and 7 to 7, broken on 5 and 5 to 6, long is 8. Joined: 1 to 8, eight days, the long rate. Broken days joined: 5 and 6. Paid days: six.

**Why this example?** It has a touching slip, one inside another, and a day that two notes name.

### Brute force

Put each day into a set and walk along it. It is hard to get wrong, but 200 slips of a year each are 73000 days to store.

### Optimal

Sort the periods by their first day. A period that begins at most one day after the end so far only moves that end, and never back. Use the same helper for the breakdowns. Two spans share the days from the later beginning to the earlier end, plus one, or none.

## Writing The Solution

Read the input, call `settle_hires`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + h · b) per case, for h hires and b joined breakdowns and the extra space is O(n).

Common mistake: Joining only periods that share a day. With inclusive dates 4 and 5 June are neighbours, and the hire falls apart.

**Join first, on both lists, and only then count and price.**
