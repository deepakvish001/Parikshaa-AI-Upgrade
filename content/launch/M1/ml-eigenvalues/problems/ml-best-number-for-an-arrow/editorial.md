## Problem

**For every colour find the one number that describes its copy best, and say how far off it still is.**

```text
Input   Output
1       3.000000 0.000000
2 3     2.000000 0.000000
2 1     2.000000 1.414214
0 3
1 1
1 0
1 -1
```

(1, -1) is copied to (1, -3). Copy dot colour is 4, colour dot colour is 2, so the number is 2 and the difference (-1, -1) is left.

## Understand The Problem

- The two arrays have one entry for each row of `V`.
- A gap of 0 means that the colour keeps its line.
- The best number can be 0 although the copy is not zero: then the copy stands at a right angle.

> **Note:** This number is called the Rayleigh quotient. It turns a rough guess of an eigenvector into a very good guess of its eigenvalue.

## Coming Up With The Solution

### Example 1: one colour by hand

Table rows 1, 2 and 2, 1, colour (2, 1). The copy is (4, 5). Copy dot colour is 13, colour dot colour is 5, so the number is 2.6. The difference is (-1.2, 2.4), of length about 2.683.

**Why this example?** No place alone says 2.6: the ratios are 2 and 5.

### Brute force

The squared gap is a parabola. Work it out at three labels and read off the lowest point, one colour at a time.

### Optimal

The squared gap is c - 2 b mu + a mu mu, with a the colour dot itself, b the copy dot the colour and c the copy dot itself. The lowest point is b / a. Colours are rows, so all copies are `V @ A.T`. Row sums of place by place products give a and b without an m by m table.

## Writing The Solution

Read the input, call `best_numbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n^2) and the extra space is O(m n).

Common mistake: Writing `V @ A`. The number is still right, because both orders give the same sum, but the gap is wrong.

**The best single number is the shadow of the copy on the colour's own line.**
