## Problem

**Count the students whose rank got better and those whose rank got worse.**

```text
Input         Output
4             1 1
50 70 40 90
60 55 40 90
```

The first list gives ranks 3, 2, 4, 1 and the second gives 2, 3, 4, 1. One student moved up and one moved down.

## Understand The Problem

- The two lists have the students in the same order.
- A rank counts only strictly bigger marks, so equal marks share a rank.
- A better rank is a smaller number.

> **Note:** A rank depends on everyone's marks, not only on the student's own.

## Coming Up With The Solution

### Example 1: ties that break

Take first marks 8, 8, 5 and second marks 9, 8, 5. The first ranks are 1, 1, 3. The second ranks are 1, 2, 3. The second student kept her marks but lost a rank, so the answer is 0 better and 1 worse.

**Why this example?** It shows that comparing a student's own two marks gives the wrong count.

### Brute force

For each student, count the bigger marks in both lists. With 50000 students that is about 5 billion comparisons, which is too slow.

### Optimal

Keep the original lists and sort a copy of each. In a sorted copy, a binary search for the first value bigger than `x` tells how many are bigger, so the rank is that number plus 1. Find both ranks for every student and compare them.

## Writing The Solution

Read the input, call `rankMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:revaluation-rank-moves-up-down-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the list itself and losing which mark belongs to which student, or giving tied students different ranks.

**Sort a copy when you need order but must also remember positions.**
