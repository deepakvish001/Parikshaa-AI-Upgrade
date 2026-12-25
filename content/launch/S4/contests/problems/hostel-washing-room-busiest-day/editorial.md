## Problem

**Find the earliest day on which the most students wash, and their number.**

```text
Input   Output
3 10    6 3
2 3 3
```

The students' days are 2, 4, 6, 8, 10 for the first and 3, 6, 9 for each of the other two. Only day 6 is in all three lists, so it has 3 students.

## Understand The Problem

- A student washes on a day exactly when `a[i]` divides the day.
- Two students with the same `a[i]` are two students on every one of their days.
- Ties go to the earliest day.

> **Note:** The crowded day need not be any student's own number. It is often a common multiple.

## Coming Up With The Solution

### Example 1: two students with the same number

Take `D = 12` and values 4, 4, 6. Count: two students have 4, one has 6. Add 2 to days 4, 8, 12. Add 1 to days 6, 12. Day 12 has 3 students, days 4 and 8 have 2.

**Why this example?** The answer, 12, is nobody's own number, and the repeat changes which day wins.

### Brute force

For every day, test every student. That is 100000 students times 500000 days, about 5·10^10 checks.

### Optimal

Count the students of each value in an array. For each value `v` with a count, add the count to days `v, 2v, 3v, ...`. Value `v` takes `D / v` steps, and the sum of `D / v` over all values is about `D log D`. Then read the first day with the largest total.

## Writing The Solution

Read the input, call `busiestDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-washing-room-busiest-da-run]]

The time complexity is O(n + D log D) and the extra space is O(D).

Common mistake: walking the multiples once per student. When many students have the value 1, that repeats the same long walk again and again.

**Group equal values, then walk their multiples once.**
