## Problem

**Watch each day's spending: one message at the soft line, and no call that could pass the hard line.**

```text
Input
1
{"soft": 800, "hard": 1000, "events": [["ask", "2027-03-01", 300], ["cost", "2027-03-01", 250], ["ask", "2027-03-01", 700], ["cost", "2027-03-01", 600], ["ask", "2027-03-01", 200], ["ask", "2027-03-01", 210]]}

Output
{"allowed": [true, true, false, false], "told": [["warn", "2027-03-01", 850], ["stop", "2027-03-01", 850]]}
```

The total becomes 850, above 800, so one warning is sent. A call of up to 200 could then reach 1050 and is refused.

## Understand The Problem

- The check happens before the call, because money that is spent cannot be called back.
- It uses the worst case, since nobody knows yet how long the answer will be.
- Every cost belongs to the day on which its call began.

> **Note:** `worst` comes from the input's length and the most output tokens you allow. Without a limit on the output there is no worst case, and no hard stop either.

## Coming Up With The Solution

### Example 1: the evening before a maths test

Soft 80, hard 100. Costs of 50 and 35 bring the total to 85, and the warning goes out at the second. A call of up to 20 is refused with a stop message. A call of up to 15 fits exactly.

**Why this example?** It shows a refusal and, right after it, a smaller call that still goes through.

### Brute force

Keep every cost in a list and add up the day's costs at each question. It is right, but on a busy day the list is read again for every pupil.

### Optimal

Keep one total a day in a dict and the messages already sent in a set. `spent` adds and compares with the soft line. `allow` adds the worst case and compares with the hard line. Each event is one step.

## Writing The Solution

Make one `SpendGuard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per event and the extra space is O(d).

Common mistake: Setting one counter to zero when a new date appears. The first cost that arrives after midnight then counts for the wrong day, and both days are wrong.

**Warn on what was spent, and refuse on what could be spent.**
