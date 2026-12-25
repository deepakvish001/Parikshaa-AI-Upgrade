## Problem

**Count the dancers at the end and find the last minute when someone joined.**

```text
Input   Output
3 4     6 2
D121
12..
.41D
```

In row 1 the student marked `1` next to the first D joins at minute 1, and so do two more. The student marked `2` in the second row then has two dancing neighbours and joins at minute 2. In total 6 dance.

## Understand The Problem

- A digit is the number of dancing neighbours that student needs.
- All students who are ready start in the same minute.
- If nobody new joins, the minute is 0.

> **Note:** A dancer never stops, so the counter of a shy student only grows.

## Coming Up With The Solution

### Example 1: one student who waits for two sides

Take one row `D12D`. At minute 1 the student marked `1` sees the left D and joins. The student marked `2` sees only the right D at that moment. At minute 2 it sees two dancers and joins. Four dance and the last minute is 2.

**Why this example?** The second student is next to a dancer from the start, but has to wait for the other side.

### Brute force

Check all cells every minute. A long narrow corridor can need tens of thousands of minutes, so the cost is near 10^10.

### Optimal

Put all first dancers in a queue with minute 0. Take them out in order. Each one adds 1 to the counter of every shy neighbour. When a counter becomes equal to the digit, that student gets the current minute plus 1 and goes to the queue. The queue holds minutes in increasing order, so the last one has the answer.

## Writing The Solution

Read the input, call `danceFloor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-dance-joins-the-shy-ones-run]]

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: copying the usual spreading code, where the first dancing neighbour starts a cell.

**When a cell needs several neighbours, count them and act exactly once.**
