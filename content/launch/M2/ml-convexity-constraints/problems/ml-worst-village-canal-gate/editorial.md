## Problem

**For each gate setting, give the worst trouble, the range of slopes allowed there, and whether any setting does better.**

```text
Input             Output
1                 4.000000000 -1.000000000 -1.000000000 0
3 3               2.000000000 -1.000000000 0.500000000 1
-1.00 0.50 2.00   6.000000000 2.000000000 2.000000000 0
4.00 1.00 -6.00
0.00 2.00 6.00
```

At setting 2 the first two villages tie at the trouble 2. Their slopes are -1 and 0.5, and 0 lies between them, so 2 is a best setting.

## Understand The Problem

- Only villages on top at this setting shape the range.
- With one village on top, the two ends of the range are the same number.
- Several settings may be best when the floor of the curve is flat.

> **Note:** Methods that walk downhill on such curves may use any slope of the range at a corner. For the function max(0, x), used in many networks, the range at 0 goes from 0 to 1.

## Coming Up With The Solution

### Example 1: two villages that pull apart

Troubles -3x + 6 and x - 2. At x = 2 both are 0, so the range goes from -3 to 1 and holds 0: best. At x = 3 they are -3 and 1; only the second is on top, the range is just 1, so moving left helps.

**Why this example?** It has one corner, and one place next to it where a single village is on top.

### Brute force

Step a tiny distance to each side and measure the slopes. With ordinary floats the choice of the distance is a gamble; it is safe only with exact numbers.

### Optimal

Make a table with a row for each village and a column for each setting. The largest value of a column is the worst trouble. Mark the villages that reach it within the tolerance and take the smallest and the largest slope among them. If 0 is inside, a flat line through the point stays below the curve everywhere, so nothing is lower.

## Writing The Solution

Read the input, call `gate_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m q) and the extra space is O(m q).

Common mistake: Comparing floats with `==`. At x = 0.3 two villages that tie on paper differ in the last digit, and half of the corner disappears.

**At a corner, keep all slopes between the two sides, and look for 0 among them.**
