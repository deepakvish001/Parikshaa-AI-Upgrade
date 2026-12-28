## Problem

**Fill a table with the Pearson correlation of each batter with each weather reading, with 0 for a column that never changes.**

```text
Input       Output
1           0.600000
4 2 1       0.000000
1.00 5.00
2.00 5.00
3.00 5.00
4.00 5.00
2.00
1.00
4.00
3.00
```

The first batter's distances are -1.5, -0.5, 0.5, 1.5 and the weather's are -0.5, -1.5, 1.5, 0.5. The products add to 3, both squared lengths are 5, so r is 0.6.

## Understand The Problem

- r does not change when a column is moved or stretched by a positive number.
- Rows of the answer are batters and columns are weather readings.
- With only two matches, r is always 1, -1 or 0.

> **Note:** A value near 0 says "no straight line". The points may still follow a curve, and even a strong r does not say which one is the cause.

## Coming Up With The Solution

### Example 1: three evenings

Runs 10, 20, 30 and wind 6, 6, 3. The distances are -10, 0, 10 and 1, 1, -2. The products add to -30. The squared lengths are 200 and 6, so r = -30 / sqrt(1200), about -0.87.

**Why this example?** It shows a strong link that is not a perfect line.

### Brute force

Take each pair of columns alone and compute its means and lengths again. With 60 by 60 columns every column is prepared 60 times.

### Optimal

The mean and the length belong to one column, so prepare each column once: centre it and divide by its length. All sums of products are then one matrix product. Columns whose largest and smallest value are equal are set to 0 first.

## Writing The Solution

Read the input, call `match_strength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n p q) and the extra space is O(n (p + q)).

Common mistake: Testing if the length is exactly 0. The mean of three values 0.1 is not exactly 0.1 in the computer, so two constant columns can seem to have r = 1.

**Prepare each column once, then one product answers every pair.**
