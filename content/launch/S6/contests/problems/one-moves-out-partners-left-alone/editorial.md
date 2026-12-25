## Problem

**Find the student whose move leaves the most others without any study partner.**

```text
Input   Output
7 7     5 2
1 2
1 3
1 4
2 3
3 4
5 6
5 7
```

Students 6 and 7 have one partner each, student 5. When 5 leaves, both are alone, so the answer is 5 with count 2. Student 1 has three partners, but all of them keep another partner.

## Understand The Problem

- A pair is an edge between two students, and the number of partners is the degree.
- A student who never had a partner is not counted.
- If no move leaves anyone alone, the answer is student 1 with 0.

> **Note:** Removing one student changes only the partners of that student, so nobody else needs to be checked.

## Coming Up With The Solution

### Example 1: one short chain

Take 4 students with pairs 1-2, 2-3, 3-4. Degrees are 1, 2, 2, 1. Student 1 has one partner, so student 2 gets 1 point. Student 4 has one partner, so student 3 gets 1 point. Both have 1, and student 2 wins the tie.

**Why this example?** Two students tie, and neither of them leaves more than one person alone, so the tie rule matters.

### Brute force

Take out each student, count all partners again and look for zeros. That is n times m steps, about 3 · 10^9 at the largest size.

### Optimal

A student v leaves someone alone only when that partner has exactly one partner, which is v. First count the degree of every student. Then read every pair once. If `degree[b]` is 1, add 1 to the count of `a`, and the other way round too. Finally take the first student with the largest count.

## Writing The Solution

Read the input, call `whoMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-moves-out-partners-left-al-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: choosing the student with the most partners. Many partners do not help if each of them has someone else to study with.

**Ask who is really affected by a removal, and count that directly.**
