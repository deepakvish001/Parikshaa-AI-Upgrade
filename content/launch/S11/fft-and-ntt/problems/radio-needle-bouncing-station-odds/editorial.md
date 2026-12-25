## Problem

**Find the chance of every needle position after k random jumps with bouncing at the ends.**

```text
Input     Output
3 2 9 1   499122177 0 499122177
1
```

From position 2 of 3, the needle alternates between the middle and an end. After 9 turns it is at one of the ends, each with chance 1/2.

## Understand The Problem

- A jump length is drawn from the list, so a repeated length is more likely.
- Left and right are equally likely.
- A bounce sends the remaining steps back, at either end.

> **Note:** The largest jump is m − 1, so one turn bounces at most once.

## Coming Up With The Solution

### Example 1: a mirror on a small dial

Take m = 4 and write the labels 1 2 3 4 3 2 around a circle of 6 places. On the dial, a jump of 2 to the right from position 3 goes to 4 and bounces back to 3. On the circle the needle just walks 2 places on, past the label 4, and lands on the label 3.

**Why this example?** It shows that a bounce is just walking on into the mirror copy.

### Brute force

Apply the turns one by one. With k = 10^9 that can never finish.

### Optimal

Put the dial and its mirror image on a circle of 2m − 2 places. Label each place with the position it copies. Because left and right are equally likely, moving d steps on the circle, in either direction, has the same effect on the labels as a bouncing jump on the dial. On the circle there are no walls, so one turn is the same shift rule everywhere: a polynomial with indices taken modulo 2m − 2. Raise it to the power k by repeated squaring: each product is one convolution, and the upper half is added back to the lower half. Finally each inner position collects its two circle places, and each end has only one.

## Writing The Solution

Read the input, call `needleOdds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-needle-bouncing-station-run]]

The time complexity is O(m log m log k) and the extra space is O(m).

Common mistake: giving the two ends two circle places as well, which counts them twice.

**Reflecting walls vanish if you walk into the mirror image instead, and a circle is easy for convolution.**
