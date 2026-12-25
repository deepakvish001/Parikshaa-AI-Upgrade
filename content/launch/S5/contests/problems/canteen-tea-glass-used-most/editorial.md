## Problem

**Find how many glasses the canteen opened and the largest number of times one glass was given out.**

```text
Input   Output
5       2 2
1 1
1 2
2 2
2 1
1 1
```

Two students take two new glasses. Student 2 returns first and student 1 returns after, so the glass of student 1 lies on top. Student 1 takes tea again and gets that glass, its second use.

## Understand The Problem

- `t = 1` is a take and `t = 2` is a return.
- A returned glass goes on top, and the top glass leaves first.
- Glasses differ from each other, so the answer depends on who returns when.

> **Note:** The number of glasses in students' hands is not enough to answer. The order of returns decides which glass is on top, and so which glass keeps getting used.

## Coming Up With The Solution

### Example 1: three students and one early return

Students 1, 2 and 3 take glasses A, B and C. Student 1 returns A, so the pile has A. Student 2 returns B, and B goes above A. The next student gets B, not A. So B has two uses and A and C have one.

**Why this example?** The first returned glass is not the first to go out again. This is exactly where a queue and a pile differ.

### Brute force

Keep each glass with the time it came back and, at every take, search all free glasses for the latest one. With 10^5 entries this can reach about 2.5 billion checks.

### Optimal

Keep a stack of free glass numbers. On a take, pop the top; if the stack is empty, make a new glass with the next number. Add 1 to its counter and remember that the student holds it. On a return, push the student's glass. At the end print the number of glasses and the largest counter.

## Writing The Solution

Read the input, call `glassUse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-tea-glass-used-most-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: counting only how many glasses are out at a time, as if the last glass taken always came back first.

**When the newest returned thing is used next, keep a stack and remember who holds what.**
