## Problem

**How do you show, for each house, the percent of its students in every grade?**

```text
Input   Output
1       1
4 2     jal 25.0 75.0
A B
jal B
jal A
jal B
jal B
```

All four students are in `jal`, so the shares are 1 of 4 and 3 of 4.

## Understand The Problem

- The rows are houses and the columns are the grades of the scale.
- Each row is divided by the size of that house only.

> **Note:** the scale decides the columns and their order, even for grades nobody got.

## Coming Up With The Solution

### Example 1: a small house next to a big one

House `agni` has one student, with grade B. House `jal` has three, all with grade A. The counts are agni 0 and 1, jal 3 and 0. Dividing by the row totals 1 and 3 gives agni 0 and 100, jal 100 and 0. Dividing by all 4 students would give 0 and 25, 75 and 0, which answers another question.

**Why this example?** with houses of different sizes, the three kinds of normalising give different numbers.

### Brute force

Count the students of each house and of each house and grade pair, then divide one by the other. It is short, but pandas does the counting and the dividing in one call.

### Optimal

`pd.crosstab(house, grade)` counts every pair and lays the counts out as a table with 0 where there is no pair. `normalize="index"` divides each row by its sum. `reindex(columns=scale, fill_value=0)` adds unused grades and keeps the order of the scale, and multiplying by 100 makes percents.

## Writing The Solution

Read the input, call `grade_shares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + h g) and the extra space is O(n + h g).

Common mistake: using `normalize=True`, which divides by the whole school.

**Say what the 100 percent is before you choose how to normalise.**
