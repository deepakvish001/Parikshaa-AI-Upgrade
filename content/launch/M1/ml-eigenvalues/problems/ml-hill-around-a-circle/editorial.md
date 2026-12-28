## Problem

**Find the highest and lowest height on a circle around the peg, and the direction of the highest place.**

```text
Input     Output
3         6.000000 1.000000 26.565051
5 4 2 1   12.000000 4.000000 90.000000
1 0 3 2   18.000000 18.000000 0.000000
2 0 2 3
```

For 5, 4, 2 the middle is 3.5, the wave is the length of (1.5, 2), so 2.5. The heights are 6 and 1.

## Understand The Problem

- The rope counts with its square: a rope twice as long makes every height four times as large.
- Only half of `q` stands in each corner of the symmetric table.
- The highest and lowest places are always a quarter turn apart.

> **Note:** The two heights for rope 1 are the eigenvalues of the symmetric table with rows p, q/2 and q/2, r.

## Coming Up With The Solution

### Example 1: a small saddle

Take 1, 0, -3 and rope 2. The middle is -1, the wave is 2. For rope 1 the heights are 1 and -3; with rope 2 they are 4 and -12. The arrow (2, 0) points east, so the direction is 0.

**Why this example?** It shows heights on both sides of the peg.

### Brute force

The path is level at the highest and at the lowest place. Find a level place by halving a quarter turn about 60 times, for each peg.

### Optimal

With the double angle, the height on rope 1 is (p + r)/2 + (p − r)/2 cos 2θ + q/2 sin 2θ. The last two terms are a dot product of a fixed arrow with a turning arrow of length 1, so they reach the length of the fixed arrow and its negative. The top comes at 2θ equal to the fixed arrow's direction. Halve it, and add 180 if it is negative.

## Writing The Solution

Read the input, call `around_the_peg`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the angle from q / (p − r) alone. When p is smaller than r, that is the lowest place.

**A squared shape on a circle is one middle and one wave.**
