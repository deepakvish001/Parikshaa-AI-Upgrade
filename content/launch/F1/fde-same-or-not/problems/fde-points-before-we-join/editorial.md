## Problem

**Add up what speaks for and against each customer, and let two limits decide who joins, who is asked about and who is new.**

```text
Input
1
{"patients": [{"id": "c1", "phone": "9820012345", "name": "asha rao", "born": 1974}, {"id": "c2", "phone": "9820012345", "name": "om patil", "born": 1950}, {"id": "c3", "phone": "9000000001", "name": "lata kale", "born": 1990}], "shop": [{"id": "s1", "phone": "9820012345", "name": "asha rao", "born": 1974}, {"id": "s2", "phone": "9111111111", "name": "lata kale", "born": 1951}], "rules": {"points": {"phone": [50, -10], "name": [30, -5], "born": [20, -5]}, "common": 2, "same_at": 80, "ask_at": 40}}

Output
{"best": 100, "ids": ["s1"], "patient": "c1", "verdict": "same"}
{"best": 40, "ids": ["s1"], "patient": "c2", "verdict": "ask"}
{"best": 15, "ids": [], "patient": "c3", "verdict": "new"}
```

c1 reaches 100 with s1 and is joined. c2 has only the phone, 40 points, and is asked about. c3 stays at 15.

## Understand The Problem

- A missing value gives 0 points, a different one gives the `differ` points.
- An agreement on a value that too many customers have gives 0, not `differ`.
- `same` needs exactly one customer over the upper limit.

> **Note:** The points and limits belong in `rules`, not in the code. The doctor will change them after the first week, and wants to see old lists judged again.

## Coming Up With The Solution

### Example 1: two brothers over the limit

Limits 60 and 30. One customer gets 80, the other 90. The higher one looks right, but both are over 60, so both go to a person, 90 first.

**Why this example?** Ten points of distance may be only a city that one card lacks.

### Brute force

For each customer and each field walk through the whole list to count who shares the value. With 100 customers and 6 fields that is 60,000 looks for one patient.

### Optimal

Count the holders of every value of every field once. Then each customer needs one short sum. Keep the scores in shop order, look first at how many reach `same_at`, then at those from `ask_at` on. A stable sort by score keeps equal ones in order.

## Writing The Solution

Read the input, call `score_patient`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s f + s log s) per patient and the extra space is O(s f).

Common mistake: Giving minus points for gaps. A camp sheet has gaps in every row, so nobody ever reaches the limit, and all patients become new customers.

**Two limits make three answers, and the middle one is where people earn their trust in you.**
