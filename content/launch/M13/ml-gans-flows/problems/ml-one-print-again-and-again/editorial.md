## Problem

**Count the good prints, the designs that have one, and the KL distance of the good counts from an even mix.**

```text
Input                         Output
2                             3 2 0.462098
5 3 2 2.0000                  0 0 1.386294
0.0000 0.0000
4.0000 0.0000
0.0000 6.0000
0.5000 1.0000 0.5000
0.5000 0.0000
0.0000 1.0000
2.0000 0.0000
4.0000 2.0000
0.0000 4.5000
1 4 1 1.0000
0.0000
1.0000
2.0000
3.0000
0.2500 0.2500 0.2500 0.2500
9.0000
```

Design 1 gets two good prints and design 2 one, so the shares are 2/3, 1/3 and 0 and KL is 2/3 log 2 = 0.462098.

## Understand The Problem

- The nearest centre is chosen by plain distance; the spread is used only afterwards.
- A print on the line is good, and a tie goes to the lower index.
- With no good print there are no shares, so the answer is log k by rule.

> **Note:** The three numbers say different things. All prints can be good while only one design is covered.

## Coming Up With The Solution

### Example 1: three stamps on a scale

Centres 0, 5 and 9, all spreads 1, r = 1, prints 0.5, 0, 5.5, 7. The first two are good for the design at 0 and 5.5 is good for the one at 5. Print 7 is equally near to 5 and 9, goes to 5 and is 2 away, so it is bad. The counts are 2, 1, 0: three good, two covered, KL 0.462098.

**Why this example?** It holds a tie, a bad print and a design that is never made.

### Brute force

For each print loop over the centres and the coordinates. With 20,000 prints, 50 centres and 3 coordinates that is 3 million steps in Python.

### Optimal

Give the prints the shape `(n, 1, d)` and the centres `(1, k, d)`; the difference has shape `(n, k, d)`, and summing squares over the last axis gives all distances. `argmin` over the centres picks the design. Compare the squared distance with the square of `r` times that design's spread, count with `bincount`, and sum `p log(p k)` over the counts above 0.

## Writing The Solution

Read the input, call `variety`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k d) and the extra space is O(n k d).

Common mistake: Leaving out the designs with no print when you compare with an even mix. The even share is 1/k for all k designs, also the missing ones.

**Good prints are not enough; ask how many different ones there are.**
