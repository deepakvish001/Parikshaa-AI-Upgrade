## Problem

**Predict the rents of new flats from a table where some rents are typed absurdly wrong.**

```text
Input        Output
1            4.581582645 23.072714876 43.618417355
16 1 3 0.5
2 7.10
4 10.80
5 13.30
6 14.90
8 19.20
9 20.70
10 23.40
12 26.80
13 28.60
15 33.30
16 34.90
18 39.20
20 516.00
3 9.00
7 17.40
11 24.70
1
10
20
```

Fifteen flats lie close to 2 times the size plus 3. The rent 516 is ignored, so size 10 gives about 23.

## Understand The Problem

- A miss up to `tube` is bargaining and costs nothing.
- Only the average miss from the judge's rule counts, so any sensible method passes.
- Absurd rents sit on both sides: 12 or 3 times too high, or 10 times too low.

> **Note:** Do not hunt for the wrong rows by hand. A cost that grows slowly does the work, because each row outside the tube pulls with the same strength.

## Coming Up With The Solution

### Example 1: five rents for equal flats

The rents are 10, 11, 12, 13 and 144. Their mean, the smallest squared miss, is 38. With a tube of 1, the value 12 costs 1 + 0 + 0 + 0 + 131 = 132, while 38 costs 27 + 26 + 25 + 24 + 105 = 207.

**Why this example?** One wrong row moves the mean by 26, and the tube cost stays with the crowd.

### Brute force

Fit, weigh each row by one over its miss, and fit again, with plain loops. Forty rounds on 60,000 numbers work, but NumPy does the same about ten times faster.

### Optimal

Standardise the columns. The cost above has two walls, at a miss of plus and minus `tube`. For each wall take 1 over the distance of the miss to it, with a small floor. Their sum is the row's weight, and their difference moves its target towards the near wall. Solve the weighted normal equations and repeat. Far rows get tiny weights by themselves.

## Writing The Solution

Read the input, call `fair_rents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n · d²) and the extra space is O(n · d).

Common mistake: Cleaning once with the standard deviation. Rents 12 times too high blow it up, so rents 3 times too high look normal and stay. Cutting the dearest and cheapest rents is no better: a small flat typed 3 times too high looks like a big one, and honest big flats are thrown away.

**Let the cost grow in a straight line and a few absurd rows lose their power.**
