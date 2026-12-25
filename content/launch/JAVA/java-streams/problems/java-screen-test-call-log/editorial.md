## Problem

**How do you pick the first `k` good scores and log exactly the work a lazy pipeline does?**

```text
Input            Output
5 2              see 40, see 75, call 75, see 30, see 90, call 90
40 75 30 90 80   picked: 75 90
1 70 2           see 40, see 75, see 30, see 90, see 80, call 75, call 80
2 70 2           picked: 75 80
```

In the first audition 40 is seen and dropped, 75 is seen and called, 30 is seen and dropped, 90 is seen and called. Two are called, so the flow stops before 80.

## Understand The Problem

- `see` is written for a score when it enters the pipeline, `call` when it has passed the test.
- The order of the log is part of the answer, not only the picked scores.

> **Note:** in kind 2 all `see` entries come first.

## Coming Up With The Solution

### Example 1: stopping early

Take the queue `5 8 6` with `low = 6` and `k = 1`. Kind 1: `see 5`, then `see 8`, `call 8`, and the flow stops; 6 is never seen. Kind 2: `see 5`, `see 8`, `see 6`, because sorting needs everything. Then 5 fails, 6 passes, `call 6`, stop.

**Why this example?** the same question gives different logs and different picks in the two kinds.

### Brute force

A `for` loop with `break` does the job: write `see`, test, write `call`, count. It is correct and fast here. The stream says the same thing as a list of steps, and you have to know when each step runs.

### Optimal

A stream is lazy. Nothing happens until `collect` asks. Then one element travels through all steps before the next one is taken. `peek` writes the log, `filter` keeps passing scores, a second `peek` logs the call and `limit` tells the source to stop. `sorted` is different: it cannot pass on the smallest score before it has seen all of them, so the first `peek` runs for the whole queue first.

## Writing The Solution

Read the input, call `audition`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n log n) and the extra space is O(q * n).

Common mistake: putting `limit` before `filter`, which looks at only the first `k` actors instead of looking until `k` are called.

**Steps run element by element, and only `sorted` makes the flow wait.**
