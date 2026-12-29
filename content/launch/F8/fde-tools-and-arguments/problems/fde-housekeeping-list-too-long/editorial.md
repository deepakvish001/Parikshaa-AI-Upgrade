## Problem

**Give as many whole rows as the limit allows and say how the rest can be had.**

```text
Input
1
{"rows": [{"id": "R101", "status": "dirty"}, {"id": "R102", "status": "dirty"}, {"id": "R103", "status": "dirty"}, {"id": "R104", "status": "dirty"}], "start": 0, "limit": 150}

Output
{"next": 3, "rows": [{"id": "R101", "status": "dirty"}, {"id": "R102", "status": "dirty"}, {"id": "R103", "status": "dirty"}], "total": 4}
```

Three rows and the frame have 138 characters. The fourth would bring them to 176, so `next` is 3 and `total` is 4.

## Understand The Problem

- `total` keeps the model honest: it can say "3 of 4" and not "only 3".
- A half row is worse than none, because the model fills in what is cut off.
- The row with `cut` is there so that the next question goes on and does not repeat.

> **Note:** Real limits are in tokens and not in characters. Characters are a safe and quick stand-in if you leave some room.

## Coming Up With The Solution

### Example 1: a list of lost things

The limit is 120 and there are two rows, the first with 30 characters and the second with 90. The frame has 35. The first row makes 65 and is taken. With the second, two more for the comma and space and three more for a `next` of null, it would be 160. So one row goes out and `next` is 1.

**Why this example?** It shows the three things that are added up: the frame, the rows and what stands between them.

### Brute force

Build the reply for every number of rows from the largest down and measure it. That is right, but it writes the same rows again and again.

### Optimal

Go through the rows once. Shorten the texts in a copy, measure the row, add 2 for the comma and space, and add the frame with the `next` that this number of rows would have. Stop at the first row that is too much. If there is none in the part, send the ID alone.

## Writing The Solution

Read the input, call `fit_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit + n) per case and the extra space is O(limit).

Common mistake: Measuring only the rows. The reply is then too long by 35 characters or more, only sometimes, and always on the busiest day.

**Cut between rows, and always say what is left.**
