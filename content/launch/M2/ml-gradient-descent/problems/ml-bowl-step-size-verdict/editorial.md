## Problem

**For each rate say how the steps behave on a bowl and where they are after k steps.**

```text
Input                       Output
1                           crawls 4.823576
6 3 1 2 5                   glides 2.375000
0.01 0.25 0.5 0.75 1 1.25   lands 2.000000
                            bounces 1.625000
                            swings -1.000000
                            escapes -8.125000
```

With a = 1 a step multiplies the distance by 1 − 2 · rate. For the six rates that is 0.98, 0.5, 0, −0.5, −1 and −1.5, one for each name.

## Understand The Problem

- The distance keeps its sign, so a negative factor means the other side.
- The name is about the rate, also when `k` is 0 or the start is the bottom.
- `far` is about the place after `k` steps: a rate that escapes may still be near.

> **Note:** A steeper bowl needs a smaller rate. The border of running away is rate = 1/a, so doubling the steepness halves the largest safe rate.

## Coming Up With The Solution

### Example 1: a shallow bowl

Take a = 0.5, c = 10, start 14, rate 1.8. The factor is 1 − 1.8 = −0.8. The distances are 4, −3.2, 2.56, so after two steps x is 12.56, and the name is `bounces`.

**Why this example?** It overshoots every time and still gets closer, which shows that overshooting alone is not a failure.

### Brute force

Walk all k steps for each rate. With 20,000 rates and a million steps that is 20 billion steps.

### Optimal

The slope is 2a(x − c). Put it into the step and take c away from both sides: the new distance is (1 − 2 · rate · a) times the old one. Call the factor q. Its place against 0.9, 0 and −1 gives the name, with the small tolerance. The place is c + (start − c) · q^k. When start equals c, answer c at once.

## Writing The Solution

Read the input, call `try_rates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: Trusting the power alone. For a rate that escapes, q^k overflows to infinity, and infinity times a distance of 0 is not a number.

**One factor tells the whole story of a rate on a bowl.**
