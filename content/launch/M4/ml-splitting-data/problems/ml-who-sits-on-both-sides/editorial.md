## Problem

**Find the test records whose student is also in the train pile, and score the program again without them.**

```text
Input         Output
1             3 0.833333 0.666667
4 6           2 7 9
4 7 7 9
7 2 9 5 7 2
1 3 0 2 1 3
1 0 0 2 1 3
```

5 of 6 looks good, but 3 of the right guesses are for students 7 and 9, whom the program had met. On the others it is 2 of 3.

## Understand The Problem

- The first number counts records; the last line lists students, each once.
- A student who is only in the train pile is not listed.
- With no new record there is nothing to measure, so the answer is `-1`, not 0.

> **Note:** When the two accuracies are far apart, the split is the fault. Deal out whole students next time.

## Coming Up With The Solution

### Example 1: a small run

Train has students 1, 2, 3. Test has 3, 3, 8, 9, and the guesses are right, right, wrong, right. All: 3 of 4, 0.75. Familiar: the two records of student 3. New: 1 of 2, 0.5. Only student 3 is listed.

**Why this example?** One familiar student has two records here, so counting students and counting records give different numbers.

### Brute force

For each test record walk through the train pile. With 30,000 records on both sides that can be 900 million comparisons.

### Optimal

One membership test over whole arrays gives a true or false for each test record. Its sum is the first answer, its opposite picks the new records, and the familiar student numbers without repeats, sorted, are the list. An average of true and false values is an accuracy.

## Writing The Solution

Read the input, call `read_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((a + b) log (a + b)) and the extra space is O(a + b).

Common mistake: Taking the average of an empty group when all records are familiar. NumPy gives `nan` with only a warning.

**A score only counts for people the model has never met.**
