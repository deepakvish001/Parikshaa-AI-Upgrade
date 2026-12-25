## Problem

**For two register numbers, find the last entry that both searches pass.**

```text
Input                  Output
7 4                    30
50 30 70 20 40 60 80   50
20 40                  70
20 80                  40
60 70
40 40
```

For 20 and 40 the searches go 50, 30 and then part. For 60 and 70 the search for 60 passes through 70, so 70 is the answer.

## Understand The Problem

- The tree is fixed by the adding order.
- One of the two numbers can itself be the answer.
- Equal numbers give that number.

> **Note:** A register added in order makes a tree that is one long line, so walking the tree can be very slow.

## Coming Up With The Solution

### Example 1: a small register

Take 8, 3, 10, 1, 6 and ask about 1 and 6. The numbers between 1 and 6 are 1, 3 and 6. The first added of these is 3, and indeed both searches go 8, 3 and then part.

**Why this example?** The top entry 8 is added before 3 but lies outside the range, so both searches pass it on the same side.

### Brute force

Read the register from the start and print the first number between a and b. With 50000 questions this can reach 5 billion comparisons.

### Optimal

An entry outside the range sends both searches the same way. The first entry inside the range separates them or is one of them. So the answer is the earliest number of the range. Sort the numbers and store their times in a sparse table for range minimum.

## Writing The Solution

Read the input, call `meetingEntries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-meter-register-meeting-e-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: taking only the numbers strictly between a and b.

**In an insertion built search tree, earlier means higher.**
