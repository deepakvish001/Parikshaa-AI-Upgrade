## Problem

**For each question, list the `k` notes whose vectors point most nearly the same way.**

```text
Input     Output
1         2 0.983870 1 0.948683
4 2 2 2   3 0.000000 2 -0.600000
9 0
1 1
3 4
0 0
1 2
-1 0
```

The note (9, 0) has the largest numbers, but it points away from (1, 2). The note (3, 4) points almost the same way and wins with 0.983870.

## Understand The Problem

- The closeness lies between -1 and 1; 1 means the same direction, -1 the opposite one.
- Multiplying a vector by 5 changes nothing.
- A vector of zeros gets 0, which beats every negative value.

> **Note:** Rounding before comparing is there for a reason. (2, 4) and (1, 2) point the same way, but the computer may find values that differ in the last digit.

## Coming Up With The Solution

### Example 1: a question and two notes

The question is (3, 4) with length 5. Note 0 is (8, 0): the sum of products is 24, the lengths give 5 · 8 = 40, so 0.6. Note 1 is (0, 2): 8 divided by 5 · 2 = 10 gives 0.8. Note 1 comes first.

**Why this example?** By the plain sum of products note 0 would win, 24 against 8, only because it is long.

### Brute force

Loop over questions, notes and numbers. With 300 questions, 3000 notes and 32 numbers that is about 29 million small steps, too slow in plain Python.

### Optimal

One matrix product, questions times the turned table of notes, gives all sums at once. The lengths of the questions as a column times those of the notes as a row give a table of the same shape. Replace its zeros by 1, divide, round, and sort the negative values in each row with a stable sort, so that equal notes keep their order.

## Writing The Solution

Read the input, call `notes_same_way`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · n · (d + log n)) and the extra space is O(q · n).

Common mistake: Dividing by zero for an empty note. The result is not a number, and it lands at the wrong place in the order.

**Compare directions, not sizes.**
