## Problem

**Judge the lists of a search in three ways and average over the searches that could be answered.**

```text
Input     Output
1         0.500000 0.500000 0.578764 1
2 4 3 2
0 3 1 0
0 0 0 0
0 1 2
3 2 1
```

The useful medicines have grades 3 and 1. The first two places hold grade 0 and grade 3, so recall is 1/2, the first hit is 1/2 and the order mark is 4.416508 / 7.630930 = 0.578764.

## Understand The Problem

- Useful means a grade above 0; the size of the grade matters only for the order mark.
- `k` cuts recall and the order mark, but not the first hit.
- The count says over how many searches the mean goes.

> **Note:** The marks can disagree. A list may find everything and still put the best medicine last.

## Coming Up With The Solution

### Example 1: a short list

All grades are 2, 1, 0, 0 and the list shows 1, 0, 2 with `k` 3. Recall is 2/2. The first hit is 1. The sum is 1 + 0 + 3/2 = 2.5, the best is 3 + 1/1.585 = 3.631. The order mark is 0.689.

**Why this example?** Recall and first hit are both perfect here, and only the order mark sees that grade 2 came late.

### Brute force

Walk through every search and every place in plain Python. The step count is fine in theory, but each step is slow.

### Optimal

Remove the searches with nothing useful. Look up the grade of each shown medicine to get a table by place. Counting and the first position above 0 give two marks. For the third, sort the full rows of grades and use one weight row for both sums.

## Writing The Solution

Read the input, call `search_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q m log m) and the extra space is O(q m).

Common mistake: Building the best list from the shown medicines. Then a search that hides the best medicine still gets full marks.

**Turn numbers into grades by place once, and all three marks can be read from that table.**
