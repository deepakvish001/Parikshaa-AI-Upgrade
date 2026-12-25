## Problem

**Which row of each patient should stay in the register?**

```text
Input    Output
1        8:icu 5:bone 9:eye
4
5 eye
8 icu
5 bone
9 eye
```

Sample 1 has two rows for patient 5. The later one says bone, so the eye row goes. Patients 8 and 9 appear once and stay.

## Understand The Problem

- A lower row is a later row.
- The patient number alone says which rows belong together.
- The kept rows stay in register order, not in number order.

> **Note:** drop_duplicates keeps the first row unless you ask for something else.

## Coming Up With The Solution

### Example 1: a patient who moves twice

Take the rows 2 icu, 6 eye, 2 burn, 2 icu. For patient 2 the last row is the fourth one, so the answer is 6:eye and then 2:icu.

**Why this example?** The first and last rows of patient 2 look the same, yet their places differ, and the place decides the order.

### Brute force

For each row, search all rows below it for the same number. That is quadratic and slow for 20000 rows.

### Optimal

A repeat here means the same pid, not the same whole row. So pass subset='pid'. The row to keep is the newest one, so pass keep='last'. pandas keeps the surviving rows where they were.

## Writing The Solution

Read the input, call `latest_entries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Using groupby and last gives the right wards, but it sorts the output by patient number.

**Name the key and say which copy wins.**
