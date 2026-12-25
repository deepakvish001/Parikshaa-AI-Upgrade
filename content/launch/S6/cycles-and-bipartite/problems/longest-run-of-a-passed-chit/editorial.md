## Problem

**Find the longest run of the chit and the smallest student who starts it.**

```text
Input         Output
6             6 6
2 3 1 3 4 5
```

Students 1, 2, 3 pass in a circle. Student 4 gives to 3, student 5 to 4 and student 6 to 5. So the runs grow to 4, 5 and 6, and student 6 wins.

## Understand The Problem

- The starting student counts in the run.
- The student who receives it a second time is not counted again.
- Each student has exactly one next student, so the path from a start is fixed.

> **Note:** With one next for each student, every path ends in a loop.

## Coming Up With The Solution

### Example 1: a tail of two into a loop of two

Let 1 give to 2, 2 give to 1, 3 give to 1 and 4 give to 3. Students 1 and 2 have run 2. Student 3 has one more than student 1, so 3. Student 4 has one more than student 3, so 4.

**Why this example?** It shows both rules: equal values on the loop, and adding one along the tail.

### Brute force

Follow the chit from every student with a set of holders. On one big loop that is 100000 × 100000 steps.

### Optimal

Start at an unsolved student and follow the arrows, noting each one's place in the path. Stop at a solved student or at one already on this path. If it is on the path, everyone from its place to the end is one loop and gets the loop length. Then pop the rest of the path from the back: each gets the run of its next plus one. Each student is handled once.

## Writing The Solution

Read the input, call `longestChit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-run-of-a-passed-chit-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: giving loop members `next + 1`. All members of a loop have the same run.

**In a one-arrow graph, find the loop first, then count backwards along the tails.**
