## Problem

**Which train bills have a near copy in test and must go, and how many test bills had such a copy?**

```text
Input   Output
1       2 1
4 3 2   2 3
10 1
248 3
251 3
400 2
245 4
250 3
255 3
90 1
```

248 and 251 both land in box 25 with 3 items, the same as the test bill 250, so train rows 0 and 1 go.

## Understand The Problem

- The box decides, not the distance: 24 and 25 are close but in different boxes.
- All columns must agree in one and the same test row.
- The two counts can differ: many train copies may belong to one test bill.

> **Note:** The copies leave train and not test, because the test pile must stay as real bills come.

## Coming Up With The Solution

### Example 1: two bills and one test bill

Grid 10 for the amount, grid 1 for the items. Train (61, 2) and (65, 2), test (58, 2). The boxes are 6, 7 and 6. Train row 0 goes, train row 1 stays, one test row was seen.

**Why this example?** 61 and 65 are near each other, yet only one of them shares the box of 58.

### Brute force

Compare every train row with every test row. With 20,000 and 5,000 rows that is 100 million comparisons of whole rows.

### Optimal

Turn both tables into boxes in one step. Stack them and let `np.unique` with `axis=0` and `return_inverse=True` give every different row one number. Now each row is a single whole number, and `np.isin` tells in both directions which numbers are on the other side.

## Writing The Solution

Read the input, call `clean_train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) · d · log(n + m)) and the extra space is O((n + m) · d).

Common mistake: Using `np.round`. It sends an exact half to the even neighbour, so 25 goes to box 2 but 35 to box 4. Adding one half and taking `np.floor` keeps the rule, below zero too.

**Make rows comparable first, then treat each row as one name.**
