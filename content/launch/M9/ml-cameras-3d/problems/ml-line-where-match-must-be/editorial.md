## Problem

**For each clicked pixel of photo 1, find the line of photo 2 on which the same car must be, and the car that fits it best.**

```text
Input           Output
1               0.000000 -1.000000 30.000000 1 1.000000 0.707107
2 3 2           0.000000 -1.000000 55.000000 -1 0.000000 0.000000
100 100 50 40
1 0 0
0 1 0
0 0 1
0 0 0
100 100 50 40
1 0 0
0 1 0
0 0 1
-1 0 0
70 30
20 55
65 60
60 31
10 10
```

The cameras differ by a step to the right, so every line is flat: the click at v = 30 can only match cars near v = 30.

## Understand The Problem

- `R` and `t` take the world to a camera; the place of the camera is not `t` but $-R^\top t$.
- $a^2 + b^2 = 1$ makes $a u + b v + c$ a distance in pixels, and $c$ the distance of pixel (0, 0).
- The Sampson distance uses only the first two numbers of each line.

> **Note:** The line does not say which car it is. Two cars on one line both fit; a third camera would tell them apart.

## Coming Up With The Solution

### Example 1: one camera ahead of the other

Take equal lenses with middle pixel (0, 0) and camera 2 one step ahead. Every line runs through (0, 0). A click at (3, 4) gives the line -4u + 3v = 0, and a car at (6, 9) is |-24 + 27| / 5 = 0.6 off.

**Why this example?** It shows all lines meeting in one pixel: the place where photo 2 would show camera 1.

### Brute force

Send two places of the ray into photo 2, join them, and measure each pair in a loop. That is 4 million pairs with many steps each, too slow in plain Python.

### Optimal

Remove the world: $R = R_2 R_1^\top$ and $T = t_2 - R t_1$. A ray, its partner and $T$ lie in one plane, which gives $F$. The products $F p$, $F^\top q$ and $q^\top F p$ are done for all rows together, and the two sums of squares are added as a column and a row.

## Writing The Solution

Read the input, call `match_cars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: Using $t_2 - t_1$ for the shift. The two shifts are written in the axes of two different cameras.

**Two photos agree when two rays and the step between the cameras lie in one plane.**
