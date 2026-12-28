## Problem

**Keep only a count, a mean and a small table, and still give the main direction of all rows seen so far.**

```text
Input   Output
1       1.000000 0.707107 0.707107
2 2     0.888364 0.983954 0.178425
2       3.333333 3.000000
1 2
3 4
1
6 3
```

Day 2 is one row, so its own table is 0. All the change comes from the gap (4, 0) between the means.

## Understand The Problem

- `day` holds only the new rows; the old ones are gone.
- `S` holds sums, not averages, so no division by n is needed. The share is the same either way.
- The sign rule looks at the entry with the largest absolute value.

> **Note:** The size of `S` does not grow. After a million rows it is still d by d.

## Coming Up With The Solution

### Example 1: two days of one area

Day 1 is 1, 3: n = 2, mean 2, S = 2. Day 2 is 8, 10: own mean 9, own S = 2. The gap is 7 and the factor 2 * 2 / 4 = 1, so S = 2 + 2 + 49 = 53. The new mean is 5.5. Directly: 20.25 + 6.25 + 6.25 + 20.25 = 53.

**Why this example?** Most of the spread lies between the days, and only the gap piece sees it.

### Brute force

Keep every row and start again each night. Memory grows without end, and 400 nights read the first rows 400 times.

### Optimal

Centre the day by its own mean and add its table. The old rows move by one fixed step to the common mean and so do the new ones. Inside each group the centred values add up to 0, so the cross terms vanish and only a multiple of the gap's products is left. Then take the top eigenvector of the small table.

## Writing The Solution

Read the input, call `add_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b * d^2 + d^3) a day and the extra space is O(d^2).

Common mistake: Keeping raw sums of products and subtracting the mean part at the end. With demands near 90,000 and changes of 0.02, the useful digits are rounded away.

**Two groups merge exactly when you also pay for the gap between their means.**
