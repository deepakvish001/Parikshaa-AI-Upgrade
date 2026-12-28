## Problem

**Among all pairs of rows with the same search and different grades, count how often the better cycle has the higher score.**

```text
Input            Output
2                4 1 5 0.900000
4                2 0 3 0.666667
8 8 8 8
2 0 1 1
70 40 60 70
5
7 7 7 3 3
1 3 2 0 0
30 50 20 10 20
```

In case 1 five of the six row pairs differ in grade; four are right and one is tied, so the share is 0.9.

## Understand The Problem

- Only equal search numbers are compared, wherever the rows stand.
- Equal grades make no pair; equal scores make a tied pair.
- The counts pass 2 billion, more than 32 bits can hold.

> **Note:** A share of 0.5 is what a coin gives. A model that gives every cycle the same score gets exactly that.

## Coming Up With The Solution

### Example 1: four rows of one search

Grades 0, 1, 1, 2 with scores 30, 10, 40, 20. All row pairs: 6, minus 1 with equal grades: 5. No ties. Read the scores in this order: 30 stands before 10 and 20, and 40 before 20, so 3 are wrong and 2 right. The share is 0.4.

**Why this example?** The wrong pairs show up as larger numbers standing before smaller ones.

### Brute force

Compare every two rows. With 70,000 rows that is about 2.4 billion comparisons.

### Optimal

A group of c rows holds c(c-1)/2 row pairs. Groups by search minus groups by search and grade give all pairs. Groups by search and score minus groups equal in all three give the ties. Now sort by search, grade, score. Equal grades then have rising scores and add nothing wrong. Join sorted blocks of doubling size: a value of the right block is in a wrong pair with each larger value of the left block. A search number in front of the score keeps searches apart.

## Writing The Solution

Read the input, call `pair_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: Sorting by grade only. Two rows of equal grade then look like a wrong pair.

**Count the easy groups, and let sorting count the rest.**
