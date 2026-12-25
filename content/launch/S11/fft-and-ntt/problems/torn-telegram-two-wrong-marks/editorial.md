## Problem

**Find the starts where the word disagrees with the tape in at most two places, and name those places.**

```text
Input      Output
8 4        4
..-.?-..   1 2 2 3
.-..       2 0
           4 1 3
           5 0
```

Start 1 disagrees at places 2 and 3, start 4 at place 3 only, and starts 2 and 5 nowhere. Start 3 has three.

## Understand The Problem

- `?` on either side agrees with anything.
- `s` counts places of the tape, and slip places count inside the word.
- Starts with three or more slips are not printed.

> **Note:** With faded marks on both sides, the usual hashing and jumping tricks for few mismatches no longer work.

## Coming Up With The Solution

### Example 1: recovering two places

Say the slips of some start are at places 2 and 7, counted from 0. Their sum is 9 and the sum of squares is 53. Then 2 · 53 − 9² = 25, so the two places differ by 5. They are (9 − 5)/2 = 2 and (9 + 5)/2 = 7.

**Why this example?** It shows that two unknown places come back from two simple totals.

### Brute force

Compare mark by mark at every start. When almost all marks agree, this is about 900 million steps.

### Optimal

A slip is a dot under a dash or a dash under a dot. With the word reversed, one convolution per case counts them for all starts. Repeat with the weight j on the word, and again with j². That gives the number k, the sum of places and the sum of squares, with six convolutions. For k = 1 the sum is the place. For k = 2 use the formula above. The sum of squares may pass the modulus, but (j2 − j1)² is below 30000², which is smaller than the modulus, so take the expression modulo 998244353 and then its square root.

## Writing The Solution

Read the input, call `nearMatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:torn-telegram-two-wrong-marks-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving the remainder negative before the square root, or squaring the sum in 32 bits.

**Weighted counts name the culprits: as many totals as there are unknown places.**
