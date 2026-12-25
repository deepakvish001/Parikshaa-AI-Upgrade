## Problem

**Count pairs of students with the same hostel and different branches.**

```text
Input   Output
5       3
1 10
1 20
2 10
1 10
2 30
```

Hostel 1 has branches 10, 20, 10, which gives two mixed pairs; hostel 2 has one mixed pair.

## Understand The Problem

- A team is an unordered pair of two students.
- The hostels must match and the branches must differ.
- The count can pass 32 bits.

> **Note:** Count each pair once, when its second student is read.

## Coming Up With The Solution

### Example 1: one small hostel

A hostel has branches 5, 5, 6, 7 in this order. The students add 0, 0, 2 and 3 partners. The total is 5.

**Why this example?** The repeated branch must not pair with itself.

### Brute force

Check all pairs. With 70000 students that is about 2.4 billion checks.

### Optimal

Read the students one by one. The partners of the new student are the earlier students of her hostel, except those who also share her branch. Keep a map from hostel to count and another from the pair (hostel, branch) to count. Add the difference to the total, then update both maps.

## Writing The Solution

Read the input, call `quizPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-quiz-same-hostel-pairs-run]]

The time complexity is O(n log n) or O(n) with hashing and the extra space is O(n).

Common mistake: making one key as hostel plus branch, so that different pairs collide.

**Count "same A, different B" as "same A" minus "same A and B".**
