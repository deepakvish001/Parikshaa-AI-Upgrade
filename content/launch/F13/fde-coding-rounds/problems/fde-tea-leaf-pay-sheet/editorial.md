## Problem

**Turn a week of text lines into one pay row for each worker, and name every line that was not used.**

```text
Input
1
{"workers": {"T-07": "Kanmani", "T-12": "Ponni"}, "rates": {"hill": 904, "river": 850}, "lines": ["T-07, hill, 12.5", "T-12, river, 20", "T-07, river, 8", "T-12, river, 3.4, 1"]}

Output
{"left_out": [{"line": 4, "why": "unreadable"}], "pay": [{"code": "T-07", "kg": "20.5", "name": "Kanmani", "paise": 18100}, {"code": "T-12", "kg": "20.0", "name": "Ponni", "paise": 17000}]}
```

Kanmani's two baskets make 11300 and 6800 paise, together 18100. Ponni's 20 kg make 17000. The line with four parts is not guessed at; it is listed.

## Understand The Problem

- The weight is checked before the names, so an unreadable line is `unreadable`, whoever wrote it.
- `kg` is a text: the sheet shows `31.0`, not `31`.
- A worker appears as soon as one good line exists, even one of 0 kg.

> **Note:** Mr. Selvan reads `left_out` first. Four lines to ask about on Saturday are better than four pluckers at his door on Monday.

## Coming Up With The Solution

### Example 1: two baskets of 0.5 kg at 5 paise a kilogram

Each basket is 5 tenths, times 5 is 25 tenths of a paisa. Together 50 tenths, which is exactly 5 paise. Rounded one by one, each 2.5 becomes 3, and the sheet says 6.

**Why this example?** It shows in one line why the place of the rounding matters.

### Brute force

Split the lines into good and bad, then go through all good lines again for each worker. It is right, but 40 workers and 200 lines already make 8000 looks.

### Optimal

Read each line once. Note it with its number and reason, or add its tenths and its tenths times rate to the worker's two sums. In the end sort by code, write the weight, and divide the money by 10, half up.

## Writing The Solution

Read the input, call `pay_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + w log w) for n lines and w workers and the extra space is O(n + w).

Common mistake: Using floats and `round`. `round(2.5)` is 2 in Python, and 0.1 kilogram has no exact float.

**Parse, join, add, round once, and report what is left over.**
