## Problem

**Find the largest product over all unbroken stretches of the cards.**

```text
Input          Output
6              6
2 3 -1 4 0 5
```

The stretch 2, 3 has product 6. Including the -1 makes the product negative, so no other stretch is larger.

## Understand The Problem

- The stretch must be unbroken and needs at least one card.
- A zero makes the product of its stretch 0.
- The limit on products means 64-bit integers are safe.

> **Note:** Adding up the best sum works with one running value. A product does not, because a minus sign can turn a bad value into a great one.

## Coming Up With The Solution

### Example 1: two negatives far apart

Take the cards -2, 3, -4. After -2 high and low are -2. At 3 the choices are 3 and -6, so high is 3 and low is -6. At -4 the choices are -4, -12 and 24, so high becomes 24. The answer is 24.

**Why this example?** The winning value came from the smallest product, which a program that keeps only the largest would have thrown away.

### Brute force

Start at every card and multiply forward. For 100000 cards this is about 5 billion multiplications.

### Optimal

Every stretch ends at some card. At card `x`, the best stretch ending there is either `x` alone or `x` times a stretch ending at the card before. If `x` is positive, the largest earlier product helps; if negative, the smallest does. So keep both, compute the three choices from the old values, and record the best `high`. A zero resets both to 0 by itself. An interviewer may ask next for the stretch itself, which you get by remembering where each value began.

## Writing The Solution

Read the input, call `bestProduct`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-best-product-of-stretc-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: updating `high` first and then using the new `high` to compute `low`. Save both old products before you change anything.

**For products, carry the minimum along with the maximum.**
