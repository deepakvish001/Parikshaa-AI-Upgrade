## Problem

**For every pair of readings, find the average product of their distances from their own means, with the divisor the case names.**

```text
Input     Output
1         4.000000 -3.000000
3 2 1     -3.000000 3.000000
1.0 4.0
3.0 1.0
5.0 1.0
```

The patient with the lowest first reading has the highest second one, so the products are negative and the shared cell is -3.

## Understand The Problem

- The grid is symmetric: the pair (a, b) and the pair (b, a) are the same.
- The diagonal holds the variances and is never negative.
- A reading that never changes gives a row and a column of 0.

> **Note:** The size of a cell depends on the units. In grams instead of kilograms it is a thousand times larger, so do not compare cells of different readings.

## Coming Up With The Solution

### Example 1: two patients at the evening clinic

Readings are (2, 10) and (6, 4), ddof 0. The means are 4 and 7. The distances are -2, 2 and 3, -3. The products are -6 and -6, so the cell is -12 / 2 = -6. The variances are 4 and 9.

**Why this example?** Each step can be checked in the head, and the minus sign has a clear reason.

### Brute force

Compare every two patients for every pair of readings. With 20,000 patients that is about 200 million pairs of patients for each cell.

### Optimal

Take away the column means. A cell is now a sum over patients of the product of two columns, and all such sums together are one matrix product of the turned table with the table. Divide by n - ddof, and return zeros when that is 0.

## Writing The Solution

Read the input, call `spread_grid`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2) and the extra space is O(n d + d^2).

Common mistake: Using the mean of the products minus the product of the means. On paper it is equal, but near a million both parts are about 10^12, and the small spread is lost in the rounding.

**Centre first, multiply after.**
