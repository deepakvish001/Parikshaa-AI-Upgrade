## Problem

**Give each centre a monthly pot that stays within its limit when many calls run at once.**

```text
Input
1
{"limits": {"Kota": 100}, "hold": 600, "events": [["start", "c1", "Kota", "2027-01-10T09:00:00Z", 60], ["start", "c2", "Kota", "2027-01-10T09:00:00Z", 60], ["left", "Kota", "2027-01-10T09:00:05Z"], ["finish", "c1", 25], ["start", "c3", "Kota", "2027-01-10T09:00:10Z", 60], ["left", "Kota", "2027-01-10T09:00:11Z"]]}

Output
[true, false, 40, true, 15]
```

Two calls of 60 ask in the same second. The first holds 60, so the second sees 40 and is refused. When the first turns out to cost 25, there is room again.

## Understand The Problem

- A pot is a centre together with a month in India, not a centre alone.
- A call's record must outlive its hold, because the cost can come later.
- Every message may arrive twice, `start` as well as `finish`.

> **Note:** On several servers the check and the hold must be one step in one place, for example a single update in the database. Two servers that each read first and write later bring the old problem back.

## Coming Up With The Solution

### Example 1: a server that dies

Pot 100, hold 60 seconds. A call of 80 starts and its server dies. For a minute only 20 is left, and then 100 again. If its cost of 70 arrives after all, 30 is left.

**Why this example?** It shows why a hold has an end, and why the cost is booked even after that end.

### Brute force

Write down every event, and for each question read the diary from the first line. It is simple to trust, but each question reads everything that ever happened.

### Optimal

Keep for each pot the booked sum and its open holds, and for each call its pot, or a mark that it was refused. `left` drops holds that are too old and adds up the rest. `finish` finds the pot through the call, removes the hold if it is there, and books the cost.

## Writing The Solution

Make one `Budgets`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) per event and the extra space is O(e).

Common mistake: Checking the money at the start and booking it only at the end. In a test with one pupil it is perfect, and with twenty at once every call sees the same money.

**Hold first, spend later, and let go of what never comes back.**
