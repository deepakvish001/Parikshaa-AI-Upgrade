## Problem

**Decide for every parcel if its score is at least 0, asking as few questions as the given order allows, and count them.**

```text
Input      Output
1          1 0 1
3 3 3 -1   1 1 2
0 1 1
-5 5 0
2 -4 0
0 1 1
1 0 0
1 2 0
```

Question 1 has the largest spread and goes first. For parcel 0 it gives 5, the score is 4, and the other two can lower it by 4 at most. The end is at least 0, so the decision is 1 after one question.

## Understand The Problem

- The rest is bounded by its own smallest and largest points, not by one number for both sides.
- The spread matters for the order, not the size: a question that always gives 900 tells nothing.
- The table `answers` keeps its columns by question index.

> **Note:** The decision is always the same as with all questions. Only work is saved, never quality.

## Coming Up With The Solution

### Example 1: two questions

Start 1, question 0 gives -2 or 2, question 1 gives 0 or 1. Before asking, the end lies from -1 to 4. Question 0 gives 2: the score is 3 and the end lies from 3 to 4. Stop with 1 after one.

**Why this example?** The second question can only add, so the lower limit is all that counts here.

### Brute force

At every step of every parcel, go over all remaining questions to find the limits: `m` times more work than the score itself.

### Optimal

The limits are the same for all parcels, so make them once: sort by falling spread and take running sums from the back of the smallest and of the largest points, with 0 at the end. The running scores of all parcels are a table with `m + 1` columns, the first being the start. Add the limits to the columns, mark where the range is on one side, and take the first mark in each row. The last column always has one.

## Writing The Solution

Read the input, call `settle_early`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m k + m log m + n m) and the extra space is O(n m).

Common mistake: Starting the check after the first question. The start value alone may settle everything.

**Know what the rest can do at most, and you know when it no longer matters.**
