## Problem

**Find the slope and the intercept of the best straight line for rent against size.**

```text
Input        Output
1            3.000000000 40.000000000
3
20 30 40
90 150 150
```

The flat of size 20 is 10 below the average size and 40 below the average rent, so it asks for a rising line. All together give slope 3 and intercept 40.

## Understand The Problem

- The slope is in hundreds of rupees for one square metre.
- The intercept need not be a rent anybody pays; it only fixes the height of the line.
- With equal sizes no slope can be seen, so the average rent is the answer.

> **Note:** The line always passes through the average flat. That is why the intercept comes from the two averages.

## Coming Up With The Solution

### Example 1: two small rooms and a hall

Sizes 10, 20, 60 and rents 40, 50, 120. The averages are 30 and 70. The differences are -20, -10, 30 and -30, -20, 50. The upper sum is 600 + 200 + 1500 = 2300 and the lower one 400 + 100 + 900 = 1400. The slope is 1.642857 and the intercept 20.714286.

**Why this example?** The sizes are not evenly spaced, so the far flat pulls more than the near ones.

### Brute force

Keep only whole-number sums of x, y, xy and x squared and put them in the multiplied-out formula. It needs one pass and gives the same line.

### Optimal

Take the averages away once, and both sums are a product of arrays and one addition. Check the lower sum before dividing. The work grows with the number of flats only.

## Writing The Solution

Read the input, call `rent_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Joining the smallest and the largest flat with a line. It ignores every flat between them, and one strange rent at an end spoils it.

**Centre both columns, divide the two sums, then let the averages fix the height.**
