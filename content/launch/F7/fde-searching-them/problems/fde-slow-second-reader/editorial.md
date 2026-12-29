## Problem

**Use a few calls of a slow scorer to order the hits better, without losing what it could not read.**

```text
Input
2
{"hits": [{"id": "PON/7", "text": "farm pond half of it"}, {"id": "CYC/2", "text": "cycle for girls"}, {"id": "PON/9", "text": "pond cost form"}], "k": 5, "limit": 3, "size": 2, "calls": 4, "busy": [], "worth": {"pond": 5, "cost": 4}}
{"hits": [{"id": "PEN/1", "text": "old men"}, {"id": "PEN/2", "text": "widow pension"}, {"id": "PEN/3", "text": "pension for all"}], "k": 1, "limit": 3, "size": 2, "calls": 1, "busy": [], "worth": {"widow": 7}}

Output
{"calls": 2, "ids": ["PON/9", "PON/7"]}
{"calls": 1, "ids": ["PEN/2"]}
```

In case 1 four pieces fit into two calls. PON/9 has both words in one piece and wins with 9; CYC/2 was read and has nothing to do with it.

## Understand The Problem

- The limit of words is silent: no error tells you that page two was not read.
- A `None` costs a call and tells nothing about the texts.
- A circular whose last piece was not rated is not judged, even if its first pieces look good.

> **Note:** Choose the number of first hits by the clock: if a call takes 300 ms and the caller waits 2 seconds, 6 calls are all you have.

## Coming Up With The Solution

### Example 1: limit 2, size 2, two calls, and the hits A `a b c`, B `c`, C `b`

The line is `a b`, `c`, `c`, `b`. Call 1 rates the two pieces of A, call 2 rates B and C. With 3 points for `c` and 1 for `b`, A gets 3, B 3, C 1. The order is A, B, C. If call 2 is busy, only A is judged, and B and C follow unjudged.

**Why this example?** It shows that a busy call changes what is known, not what exists.

### Brute force

Work out how many calls succeed. That number times the size is how many pieces from the front are rated. Score these from the case's own data. A real client cannot do this, but it proves the order.

### Optimal

Make a flat line of pieces with the number of their hit. Send slices; move on only after a real answer; stop when no call is left. Then a hit with all its scores gets its maximum, any other joins the rest. Judged above 0 first, then the rest.

## Writing The Solution

Read the input, call `second_look`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(W + h log h) per case, with W words and h hits and the extra space is O(W).

Common mistake: One list of scores with a zero for everything unknown. The screen is then shortest exactly when the system is busiest.

**Not read is not the same as not relevant.**
