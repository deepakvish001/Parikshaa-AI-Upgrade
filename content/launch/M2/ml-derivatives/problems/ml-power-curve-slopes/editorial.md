## Problem

**Find the exact slope of a sum of powers at many points.**

```text
Input                  Output
2                      -4.000000 2.000000 20.000000
4 3                    0.000000 0.000000
1.00 -4.00 0.00 2.00
0.00 1.00 -2.00
1 2
7.00
3.00 -1.00
```

The terms -4x and 2x^3 have slopes -4 and 6x^2. At 0, 1 and -2 the sums are -4, 2 and 20. The 1 at the start adds nothing.

## Understand The Problem

- `coef[k]` belongs to the power `k`, so the place in the array is the power.
- The number `coef[0]` never changes the answer.
- A 0 in the middle means that this power is missing; the ones after it keep their places.

> **Note:** The rule fits the short step. For $x^2$ a step `h` gives the guess $2x + h$, and when `h` shrinks to 0 only $2x$ is left.

## Coming Up With The Solution

### Example 1: a curve with three terms

Take $5 - 2x + 3x^2$ at x = 2. The 5 gives 0. The term -2x gives -2. The term 3x^2 gives 3 times 2 times 2 = 12. The slope is 0 - 2 + 12 = 10.

**Why this example?** It has a number alone, a plain x and a real power, which are all the cases there are.

### Brute force

For each point go over the terms, build each power by multiplying again and again, and add. With 20,000 points and 8 powers this is well under a million steps, so it is fine.

### Optimal

The rule turns the numbers into new ones, `k * coef[k]`, each for a power one lower. Then the slope is again a sum of powers. Start from the highest one: multiply what you have by `x` and add the next number. No power is ever built on its own, and with NumPy each step works on all the points together.

## Writing The Solution

Read the input, call `power_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n) and the extra space is O(m).

Common mistake: Bringing the power down but leaving it unchanged, so that $x^3$ gives $3x^3$.

**Multiply by the power, then make the power one less, term by term.**
