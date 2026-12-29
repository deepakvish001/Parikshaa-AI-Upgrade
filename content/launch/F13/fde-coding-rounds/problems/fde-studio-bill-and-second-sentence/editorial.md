## Problem

**Add a second price rule, an evening price and a daily limit to a bill that works, without changing what was agreed before.**

```text
Input
1
{"sessions": [{"id": "S-1", "band": "Dhulo", "day": "2026-03-20", "from": "18:00", "to": "19:40", "rate": 40000, "booked": "2026-03-02"}, {"id": "S-2", "band": "Megh", "day": "2026-04-10", "from": "10:00", "to": "11:00", "rate": 40000, "booked": "2026-04-01"}, {"id": "S-3", "band": "Megh", "day": "2026-04-10", "from": "19:00", "to": "21:00", "rate": 60000, "booked": "2026-04-02"}], "change": {"from": "2026-04-01", "evening": ["18:00", "22:00"], "most": 150000}}

Output
{"S-1": 70000, "S-2": 40000, "S-3": 110000}
```

In sample 2 three sessions of one band lie on one day in May. One is old and pays 60000. The two new ones share 100000: 37500 and 62500.

## Understand The Problem

- The rule belongs to the agreement and not to the day of playing.
- A quarter is day or evening as a whole, by its beginning.
- The daily limit joins sessions, so it needs an order.

> **Note:** The first four tests of your own should be the old ones. If the first rule gives other numbers now, the follow-up has broken something.

## Coming Up With The Solution

### Example 1: a session from 17:50 to 18:20 at 600 rupees an hour

The quarters begin at 17:50 and 18:05. The first costs 150 rupees, the second 225, together 375. By the start alone it would be 300, by the end alone 450.

**Why this example?** One session shows why the question "does it begin or end in the evening?" had to be asked.

### Brute force

Go through each session minute by minute and pay whenever a quarter begins. For the limit, add up for each session all earlier ones of the band on that day. Simple, but the sessions are compared with each other again and again.

### Optimal

Sort the sessions by `from` and `id`. Choose the rule by the last agreement. Count each quarter as 2 eighths of the hourly rate, or as 3 when it is a new-rule evening quarter, and round once. New prices are then taken out of what is left for this band and day.

## Writing The Solution

Read the input, call `bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s log s) for s sessions and the extra space is O(s).

Common mistake: Replacing the old rule. The bands that booked in March for May are the first who will call.

**A new rule stands beside the old one, and a date that both sides know chooses between them.**
