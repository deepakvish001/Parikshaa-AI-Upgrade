## Problem

**Cut each repair job into parts of a fixed number of steps, where neighbours share a few.**

```text
Input
1
{"jobs": [{"job": "Open the pump", "steps": ["Switch off", "Close the valve", "Open the cover", "Take out the ring", "Clean the seat", "Oil the seat"]}], "size": 3, "overlap": 1}

Output
[{"from": 1, "job": "Open the pump", "steps": ["Switch off", "Close the valve", "Open the cover"]}, {"from": 3, "job": "Open the pump", "steps": ["Open the cover", "Take out the ring", "Clean the seat"]}, {"from": 5, "job": "Open the pump", "steps": ["Clean the seat", "Oil the seat"]}]
```

Size 3 and overlap 1 give beginnings at steps 1, 3 and 5. The third part reaches step 6, so there is no fourth.

## Understand The Problem

- `from` lets the chat say "steps 3 to 5" and link to the right place.
- Every job starts afresh: a step of one repair is dangerous inside another.

> **Note:** An overlap costs storage and search time. One or two steps are usual, half a part is a lot.

## Coming Up With The Solution

### Example 1: a job of 7 steps, size 4, overlap 2

The beginning moves by 2. The parts are steps 1 to 4, 3 to 6 and 5 to 7. The third one is short and holds the last step, so we stop. Beginning at 7 would give a part with step 7 alone, which is in the third part already.

**Why this example?** The short end and the needless last part both appear in one small job.

### Brute force

Fill a part step by step and, when it is full, copy its tail into a new one. It is correct, but there are more places for a slip.

### Optimal

For each job let `start` go 0, `size - overlap`, and so on. Add the steps from `start` to `start + size` with the number `start + 1`. If `start + size` has reached the length, leave the loop. Each step is copied into only a few parts.

## Writing The Solution

Read the input, call `cut_jobs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * size) for n steps and the extra space is O(n * size).

Common mistake: Testing `start >= len(steps)` instead of the end of the part. Everything looks right until a job ends with a part made only of repeats, and the search returns the same steps twice.

**Move by size minus overlap, and stop when the end is inside.**
