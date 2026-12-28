## Problem

**Guess the new helper's score from trips of the old one, and say how many of the trips the guess really rests on.**

```text
Input                  Output
1                      3.000000 4.371429 1.324324
2 2 2 0.5 3
0.800 0.200
0.500 0.500
2 1
0 1 0
0 1 1
0.4000 0.2500 0.4000
2 6 1
```

At step 1 trip 1 holds 3 of the 3.5 units of weight, so its 6 points count almost alone and two trips are worth only 1.32.

## Understand The Problem

- A step is weighted only by the choices made up to it.
- A trip that ended stays in the sum below the line with its last weight.
- A small smallest $N_t$ means: do not trust this score.

> **Note:** Dividing by the sum of weights makes the guess slightly wrong on average but far steadier than dividing by the number of trips.

## Coming Up With The Solution

### Example 1: two trips of one step

The new helper chooses a tool with chance 0.6; the old one had 0.2 in trip 1 and 0.6 in trip 2. The weights are 3 and 1. With 10 and 2 points the score is (30 + 2) / 4 = 8, while the plain mean is 6. The trips that count are 16 / 10 = 1.6.

**Why this example?** Trip 1 was rare for the old helper and usual for the new one, so it speaks for three.

### Brute force

Follow the formulas with exact fractions. After 300 steps each fraction has hundreds of digits, and every trip multiplies them again at every step.

### Optimal

Lay the logarithms of the ratios out in a table, one row a trip, with 0 in the places after its end: a running sum along the row then keeps the last weight by itself. Cut at the logarithm of `clip`. Take the largest value of each column away before `np.exp`; the same factor above and below cancels in both formulas, and nothing disappears.

## Writing The Solution

Read the input, call `score_new`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(E T) and the extra space is O(E T).

Common mistake: Multiplying the ratios directly. A step whose weights are all near $10^{-400}$ looks empty, and a product that is too large turns to infinity and never comes back.

**Weigh what the new helper would have done, and always ask how many trips are left.**
