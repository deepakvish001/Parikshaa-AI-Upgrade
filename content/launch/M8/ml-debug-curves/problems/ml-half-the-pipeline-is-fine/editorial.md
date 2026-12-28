## Problem

**With few questions, find the last stage that is surely the same and the first that surely differs.**

```text
Input   Output
2       2 3
8 3     1 4
1 4
5 2
2 2 3
```

Stage 4 is the middle and cannot be compared. The fault at 3 lies before it, so nothing before 4 may be thrown away.

## Understand The Problem

- `"same"` clears a stage and all before it; `"different"` puts the fault at that stage or before.
- `"skip"` clears nothing.
- The answer is a pair, since the fault may sit inside a block that nobody can compare.

> **Note:** Real bisecting tools have a skip answer for the same reason: some old versions do not even build.

## Coming Up With The Solution

### Example 1: ten stages, 5 and 6 closed

Say the fault is at 4. Stage 5 is skipped, then 6 as well. Of the seven others 4 is the middle: different. Left are 1 to 3: 2 says same, 3 says same. The answer is 3 and 4 after five questions.

**Why this example?** The first two questions met closed stages right beside the fault, and neither end moved.

### Brute force

Ask every stage from the front. It is right, but a million stages need up to a million questions.

### Optimal

Hold two ends and the skipped stages between them. Among the stages not asked yet, ask the middle one. An answer leaves at most half of them, which happens at most $\lceil \log_2 n \rceil$ times; a skip removes one, at most $s$ times. So the limit always holds, with two to spare. Stop when nothing unasked is left.

## Writing The Solution

Read the input, call `blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n + s) questions, O((log n + s) s) steps and the extra space is O(s).

Common mistake: Stepping past a closed stage without remembering it. A wide block is then paid for again after every answer.

**"I do not know" is an answer of its own; never file it under yes or no.**
