## Problem

**For each pair of boards, say whether the second can be reached from the first.**

```text
Input   Output
5 4 5   10100
1 2
2 4
3 4
4 5
1 5
3 2
2 2
5 1
4 3
```

From 1 the arrows lead to 2, 4 and 5. Board 3 leads to 4 and 5 only. So the answers are 1, 0, 1, 0, 0.

## Understand The Problem

- Arrows only go up in number, so number order is a topological order.
- A board reaches itself.
- The memory limit rules out a bit for every pair of boards.

> **Note:** The bits can stand for questions instead of boards.

## Coming Up With The Solution

### Example 1: a fork and a join

Take arrows 1-2, 1-3, 2-4 and 3-4, with questions (1, 4), (2, 3) and (3, 4). Bit 0 starts at 1, bit 1 at 2, bit 2 at 3. After the pass board 4 holds all three bits, and board 3 holds bits 0 and 2 only.

**Why this example?** Question (2, 3) is a no although both boards lie between 1 and 4.

### Brute force

Search from every start. 30000 searches over 40000 arrows is about a billion steps.

### Optimal

Split the questions into groups of 2048. Give question j of a group bit j at its start board. Visit the boards in increasing order and OR each board's bits into the boards its arrows point to. Then read bit j at the end board. Each group costs one pass, and only 256 bytes per board.

## Writing The Solution

Read the input, call `canWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:market-arrow-boards-can-you-wa-run]]

The time complexity is O((n + m) · q / 64) and the extra space is O(n + m + 32 · n).

Common mistake: forgetting to clear the bits before the next group, which turns old starts into false yes answers.

**When a table of all pairs is too big, carry only the bits you were asked about.**
