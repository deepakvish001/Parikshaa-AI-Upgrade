## Problem

**Make the board tell apart a wagon that is on time and a wagon nobody knows about.**

```text
Input
1
[{"no": "BX-1", "late_min": 5, "tonnes": 58}, {"no": "BX-2", "late_min": 40, "tonnes": 60}, {"no": "BX-3", "late_min": 15, "tonnes": 59}]

Output
{"average": 20, "late": 1, "not_told": 0, "on_time": 2, "tonnes": 177}
```

Everything is known in sample 1, so the broken program shows it rightly too. That is why nobody noticed for months.

## Understand The Problem

- `0` in the feed means on time or empty. A missing name and `null` both mean "not known".
- The average is over the known delays only.
- A total with one unknown load is not a total, so the board shows a dash.

> **Note:** A good board also becomes red when `not_told` passes some share, for example a fifth of the wagons.

## Coming Up With The Solution

### Example 1: three wagons, two of them silent

One wagon is 30 minutes late, two say nothing. The old program makes the list 30, 0, 0: two on time, average 10. The mended one makes the list 30: none on time, one late, two not told, average 30.

**Why this example?** The same feed gives a calm picture and a true one.

### Brute force

Go wagon by wagon with one counter for each box. Put each value into "known" or "not known" before using it, and round the average by hand.

### Optimal

Build the list of known delays and the list of known loads with a test for `None`. Then `not_told` is the difference between two lengths, the average uses the shorter length, and the total is valid only when the lengths are equal.

## Writing The Solution

Read the input, call `board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) per moment and the extra space is O(w).

Common mistake: Mending it with `if w.get("late_min")`. It leaves out the silent wagons, but every wagon that is exactly on time as well.

**A default is a claim: write 0 only when somebody has told you 0.**
