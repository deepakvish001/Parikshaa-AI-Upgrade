## Problem

**For every weaver, find the longest run of consecutive design numbers inside that weaver's school.**

```text
Input     Output
4         4 2 1 1
1 3 4 2
1 1 2
```

The founder's school holds 1, 2, 3 and 4. Weaver 2's school holds 3 and 2. Weavers 3 and 4 have one number each.

## Understand The Problem

- The school is the subtree of the weaver.
- A repeated number counts only once in a run.
- Numbers in a run may come from different branches.

> **Note:** A teacher always has a smaller number than the student, so sizes can be added in one backward pass.

## Coming Up With The Solution

### Example 1: two branches that complete each other

A founder with design 3 has two students, with designs 2 and 4. The student with design 2 also taught a weaver with design 1. So the first student's school holds 2 and 1, a run of 2. The other school holds 4, a run of 1. At the founder, 3 joins the run 1, 2 on its left and 4 on its right, giving 4.

**Why this example?** One new number can glue two runs from two branches, so the answer of a teacher is not just the best of the students.

### Brute force

Collect the school of every weaver and sort it. On a long line of 60000 weavers this is about 10^10 steps.

### Optimal

Numbers are only added inside one school, so a run needs its length only at its two ends. A new number `x` reads the length ending at `x - 1` and starting at `x + 1`, and writes the sum plus 1 at both new ends. To build a school, keep the arrays of the biggest student's school and add only the other branches. A weaver is added again only when it lies in a smaller branch, and then the school at least doubles, so each weaver is added O(log n) times.

## Writing The Solution

Read the input, call `longestRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:weaving-school-border-number-r-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding a number twice. Its old length is read again and the runs become longer than they are.

**When only additions happen, run lengths at the two ends are enough, and the biggest child is never rebuilt.**
