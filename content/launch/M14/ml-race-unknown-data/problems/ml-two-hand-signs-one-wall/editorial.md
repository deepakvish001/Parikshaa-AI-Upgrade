## Problem

**Find the two signs whose light, added together, gives each photo.**

```text
Input                                                                                                                                                                                                                                                              Output
1                                                                                                                                                                                                                                                                  0 1
6019 0 7 3 1 2                                                                                                                                                                                                                                                     1 2
2 -0.03 -0.00 0.05 0.05 0.05 0.08 0.08 -0.04 0.00 0.09 0.42 0.42 0.19 0.12 0.06 0.17 0.37 1.28 0.91 0.48 0.21 0.02 0.36 1.25 1.26 1.31 0.58 0.14 -0.01 0.07 0.41 1.29 0.86 0.55 0.18 0.01 0.05 0.20 0.44 0.45 0.23 0.16 0.08 0.04 0.06 0.12 0.13 0.21 0.23
0 0.14 0.23 0.21 0.27 0.22 0.24 0.27 0.17 0.16 0.30 0.69 0.66 0.31 0.21 0.18 0.28 0.69 1.85 1.31 0.68 0.22 0.16 0.68 1.84 1.89 1.85 0.87 0.31 0.14 0.28 1.07 1.84 1.34 0.53 0.25 0.17 0.20 0.65 0.90 0.67 0.34 0.18 0.12 0.15 0.17 0.25 0.20 0.22 0.22
1 -0.04 -0.01 0.05 0.06 0.04 0.06 0.11 -0.02 0.07 0.23 0.57 0.28 0.04 0.04 -0.02 0.35 0.74 1.10 0.31 0.14 0.00 0.01 0.38 1.13 1.10 1.11 0.31 0.02 -0.05 0.30 0.72 1.15 0.34 0.09 0.08 -0.03 0.06 0.36 0.26 0.07 0.04 -0.02 0.03 0.01 -0.01 0.03 -0.02 0.04 -0.04
0.18 0.16 0.20 0.21 0.13 0.10 0.12 0.18 0.28 0.59 1.32 0.74 0.19 0.08 0.21 0.97 1.73 2.98 1.27 0.52 0.15 0.26 1.14 2.89 2.95 2.86 1.08 0.20 0.28 0.79 1.94 2.98 1.32 0.57 0.19 0.26 0.38 1.08 1.16 0.64 0.25 0.18 0.27 0.28 0.32 0.26 0.28 0.28 0.24
0.31 0.29 0.29 0.30 0.25 0.17 0.16 0.28 0.30 0.58 1.23 0.93 0.32 0.18 0.28 0.72 1.37 3.12 1.74 0.84 0.21 0.27 1.12 3.15 3.08 3.00 1.17 0.17 0.26 0.56 1.34 3.02 1.76 0.90 0.14 0.17 0.24 0.58 0.93 0.76 0.18 0.08 0.19 0.12 0.17 0.19 0.11 0.11 0.08
```

The two photos hold the light of two single signs each. The printed pairs are the ones that explain almost all of the light.

## Understand The Problem

- Light adds up, so a photo is one strength times one sign plus another strength times another sign.
- The palm is in every sign and tells nothing.
- Each of the two players may have moved by a cell in his own way.
- Ground light is a tilted sheet with three unknown numbers.

> **Note:** Judging one sign at a time is unfair. A sign that shares two fingers with the strong one looks more present than the weak sign that is really there.

## Coming Up With The Solution

### Example 1: a wall of three cells

Let A = (1, 1, 0), B = (0, 1, 1) and C = (1, 0, 0). The photo is (2, 2.5, 0.5), which is 2A + 0.5B. Alone, A and C each match with 3.2 and 2.0, B with 2.1. As pairs, A and B leave nothing, while A and C leave a squared error of 0.25 at best.

**Why this example?** It shows that the right pair explains the photo fully, though the single matches of B and C are almost equal.

### Brute force

Take the best single sign out of the photo and look for the best sign in the rest. It is short and passes, but one wrong first step cannot be repaired.

### Optimal

Project constant, rightward and downward light out of all rows. Average the photos of each sign, make nine moved copies, project again and scale to length 1. For each photo compute its match with every copy once. The energy explained by a pair then needs only two matches and the overlap of the two copies, so all pairs are one array formula. Skip pairs of the same sign and negative strengths.

## Writing The Solution

Read the input, call `read_two_signs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (9k)^2 + (9k)^2 * side^2) and the extra space is O((9k)^2).

Common mistake: Moving the templates but forgetting the tilted light. The bright side of the wall then looks like fingers.

**When signals add, compare sums with sums.**
