## Problem

**Find how many checked sheets come from students the app already knew, and how good it is on the others.**

```text
Input            Output
1                0.400000 0.800000 0.666667
4 5
11 12 13 12
11 12 40 41 41
3 2 1 0 2
3 2 1 1 2
```

Two of five sheets are from known students, four of five guesses are right, and two of the three new ones.

## Understand The Problem

- `built_ids` may name a student many times; that changes nothing.
- The shares count sheets, so a student with two sheets counts twice.
- With no new student at all the third number is `-1`.

> **Note:** Splitting the sheets by chance would not have helped. Two sheets of one student look alike, so the split has to be made by student.

## Coming Up With The Solution

### Example 1: a small evening batch

The app has met student 7. Checked sheets are from 7, 7, 8 and 9, and the guesses are right, right, wrong, right. The app knows 2 of 4 sheets, 0.5. Over all sheets 3 of 4 are right, 0.75. Over the new students 1 of 2 is right, 0.5.

**Why this example?** The good total comes only from the two sheets of a student it remembers.

### Brute force

Search all old sheets for every checked one. With 30,000 of each that is 900 million comparisons.

### Optimal

Ask once for all sheets whether the student number is in `built_ids`; `np.isin` sorts and answers quickly. The average of these marks is the first number. The average of `truth == guess` is the second. For the third keep only the entries that are not marked and average those, after a look whether any are left.

## Writing The Solution

Read the input, call `honest_check`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((k + n) log k) and the extra space is O(k + n).

Common mistake: Setting the known sheets to wrong and still dividing by all of them. They must leave the count below the line as well.

**A fair check uses only people the model has never met.**
