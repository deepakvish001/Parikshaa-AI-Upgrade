## Problem

**Print each student's share of toffees and the toffees left.**

```text
Input   Output
50 8    Each: 6
        Left: 2
```

50 toffees for 8 students give 6 each. That uses 48, so 2 remain.

## Understand The Problem

- `t` is the number of toffees.
- `s` is the number of students and is never 0.
- A toffee cannot be cut, so the share is a whole number.

> **Note:** In Python use `//` for whole division. In JavaScript use `Math.floor`.

## Coming Up With The Solution

### Example 1: a small class

With 17 toffees and 5 students, each gets 3. That is 15 toffees given out, so 17 - 15 = 2 stay with the teacher.

**Why this example?** Some toffees are left, so both lines have a number that is not zero.

### Brute force

You could hand out one toffee to each student, round after round, until a full round is not possible. It is right, but slow when there are many toffees.

### Optimal

The share is the whole part of `t` divided by `s`. The students together take `each * s` toffees. What stays is `t` minus that. Print the two labelled lines.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:childrens-day-toffee-share-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using `/` in Python, which prints `6.25` and not `6`.

**Whole division gives the share, and subtraction gives the rest.**
