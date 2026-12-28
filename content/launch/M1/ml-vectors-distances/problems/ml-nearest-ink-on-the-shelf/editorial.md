## Problem

**For every dot find the row of the closest ink and how far it is.**

```text
Input       Output
1           1 5.000000
3 2 3       0 103.077641
200 30 40
0 0 0
60 80 210
0 3 4
100 15 20
```

The dot (0, 3, 4) is 5 away from the black ink in row 1. The dot (100, 15, 20) is equally far from rows 0 and 1, so row 0 wins.

## Understand The Problem

- Each row is one ink or one dot, each column one channel.
- The answer has one row number and one distance per dot, never per ink.
- Equal distances go to the smaller row number.

> **Note:** The same search finds the closest word, face or song once these are written as vectors.

## Coming Up With The Solution

### Example 1: a tiny shelf

The inks are 10 and 40, with one channel, and the dot is 22. The squared gaps are 144 and 324. The smallest is at row 0, and its root is 12.

**Why this example?** It shows that the root is needed once, after the choice.

### Brute force

Compare each dot with each ink, channel by channel. With 3000 dots, 3000 inks and 16 channels that is 144 million steps in plain Python.

### Optimal

Change both arrays to a wide type. The square of a gap opens into two squares and a product, so the whole table is two sums of squares minus twice one matrix product. `argmin` along the inks gives the first smallest one. Whole numbers of this size stay exact in float64, so ties stay ties.

## Writing The Solution

Read the input, call `closest_ink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · q · d) and the extra space is O(k · q).

Common mistake: Subtracting in `uint8`. There 5 minus 10 is 251, and near inks suddenly look far.

**Widen the type, build the table of squared distances, choose, and take the root last.**
