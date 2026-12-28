## Problem

**Find each learner's signed distance from the border $p = q$, and the smallest change of one feature that brings the learner onto it.**

```text
Input             Output
1                 1
3 2 -5.00 0.500   2.000000000 -2.500000000
3.00 4.00         -1.000000000 1.250000000
1.00 3.00         0.000000000 0.000000000
0.00 0.00
-1.00 2.00
```

Learner 2 has the sum -5, so the distance is -5 / 5 = -1. Feature 1 must grow by 5 / 4 = 1.25.

## Understand The Problem

- The cut is a chance, but the border is a rule for the sum $w \cdot x + b$.
- The distance has the sign of the learner's side, and the needed change can have either sign.
- A feature with weight 0 can never bring anyone to the border.

> **Note:** For a cut above 0.5 a learner with a chance of 0.7 may well be on the "no" side. The model is the same, only the border has moved.

## Coming Up With The Solution

### Example 1: a strict school

Let $w = (0.6, 0.8)$, $b = 0$, $q = 0.9$ and $x = (2, 1)$. The sum is 2, which is over 0, but the border is at $\log(9)$, about 2.197. The learner is short by 0.197. The length of $w$ is 1, so the distance is -0.197. Feature 1 must grow by 0.197 / 0.8, about 0.247.

**Why this example?** With the cut 0.5 this learner would be booked; with 0.9 not, and only the number 2.197 says so.

### Brute force

For each learner one can work out the nearest border point and measure the way to it. That is right, and shows what the short formula means.

### Optimal

The chance is at least $q$ exactly when $w \cdot x + b$ is at least $\log(\frac{q}{1 - q})$. Call the part over it $r$. A step of length 1 along $w$ changes the sum by $\|w\|$, and no direction changes it faster, so the distance is $r / \|w\|$. Adding $a$ to feature $j$ changes the sum by $a w_j$, so $a = -r / w_j$, which is smallest in size for the largest $|w_j|$. `np.argmax` returns the first of equal values, as the tie rule asks.

## Writing The Solution

Read the input, call `cross_the_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n).

Common mistake: Taking $q$ itself off the sum. A chance and a sum live on different scales; the logarithm of the odds joins them.

**A cut on the chance is a cut on the sum, moved by the log odds of the cut.**
