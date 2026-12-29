## Problem

**Name every difference between two versions, and say for each whether this one program can fail by it.**

```text
Input
1
{"old": {"request": {"to": {"type": "text", "must": true}}, "answer": {"rake": {"type": "text", "must": true}, "kg": {"type": "whole", "must": true}}}, "new": {"request": {"to": {"type": "text", "must": true}, "note": {"type": "text", "must": false}}, "answer": {"rake": {"type": "text", "must": true}, "kg": {"type": "text", "must": true}}}, "uses": {"request": ["to"], "answer": ["rake", "kg"]}}

Output
[{"breaks": true, "change": "type", "field": "kg", "side": "answer"}, {"breaks": false, "change": "added", "field": "note", "side": "request"}]
```

Sample 1 has two differences. A number that became a text hurts, because we read it. A new field that may be left out does not.

## Understand The Problem

- In a request the railway reads and we send. In an answer it is the other way round.
- A stricter reader is a danger to the sender; a freer sender is a danger to the reader.
- `uses` turns a general notice into an answer for one customer.

> **Note:** Mr. Toppo gets only the rows with `breaks`. The full list goes into the work plan.

## Coming Up With The Solution

### Example 1: the field `cover` on both sides, with one new word

`TANK` is added to `cover`. In the request the railway now takes one word more; we send only the old ones, so nothing fails. In the answer our screen may receive `TANK`, which it does not know: it breaks, if we read `cover`. If we never read it, it does not.

**Why this example?** One change gives three verdicts.

### Brute force

Write down a table of 16 rows, from side and change to "always", "never", "if used" or "if not used". Then look up each difference in it. The table is long, but you can check it line by line with the customer.

### Optimal

Find the differences once, in the same way for both sides, and decide with two facts: are we the sender, and do we use the field? Only `added` and `must` in a request can hurt a program which does not send the field.

## Writing The Solution

Read the input, call `compare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f + w) for f fields and w words and the extra space is O(f + w).

Common mistake: Learning "additions are safe, removals are not". A new must field and a new word in an answer are additions, and both stop the program.

**Ask who has to understand the change, and then whether it is you.**
