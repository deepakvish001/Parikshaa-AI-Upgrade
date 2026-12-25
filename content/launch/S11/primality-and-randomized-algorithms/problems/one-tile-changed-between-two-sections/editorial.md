## Problem

**For two sections of equal length, say whether changing at most one tile of the first makes their colour counts equal, and name the change.**

```text
Input             Output
8 4               2 7
2 5 2 7 2 2 9 5   5 7
1 2 3             2 9
1 4 3             0 0
1 6 3
3 4 2
```

The first section of question 1 is 2,5,2 and the second is 5,2,7. They share one 2 and one 5, so only a 2 has to become 7. In question 3 the second section starts at tile 6 and reads 2,9,5. A 2 and a 5 match, so the other 2 must become 9.

## Understand The Problem

- A section is a multiset: order does not matter, counts do.
- `x y` is read from A to B: `x` is the extra colour of A, `y` the extra colour of B.
- `0 0` and `-1 -1` are never confused with colours, since codes start at 1.

> **Note:** Sections can be long and there are many questions, so each question must cost constant time.

## Coming Up With The Solution

### Example 1: one change hidden in a shuffle

Let A be 4,8,8 and B be 8,3,4. The sums are 20 and 15, so x - y = 5. The squares give 144 and 89, so x^2 - y^2 = 55 and x + y = 11. Then x = 8 and y = 3. The weights agree, so the answer is 8 3.

**Why this example?** The order of B is different, and only the sums of the sections are used.

### Brute force

Count the colours of both sections for every question. With 35000 questions on long sections this is about 10^9 steps.

### Optimal

If one tile goes from x to y, then the sums differ by x - y and the sums of squares by (x - y)(x + y). From these two numbers x and y follow. This is only a proposal, because other collections give the same two numbers. So give each colour a random 64-bit weight and keep prefix sums of weights. Equal weight sums mean equal collections, with a failure chance near zero. Otherwise the proposal is right exactly when the weight difference is weight[x] - weight[y].

## Writing The Solution

Read the input, call `changedTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-tile-changed-between-two-s-run]]

The time complexity is O(n + q + C), C is the largest colour code and the extra space is O(n + C).

Common mistake: trusting the two sums. The sections 1,4,6,7 and 2,3,5,8 agree in both and have nothing in common.

**Use exact arithmetic to guess and random weights to verify.**
