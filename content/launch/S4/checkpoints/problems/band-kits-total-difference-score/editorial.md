## Problem

**Add up, over all pairs of bands, the weights of the instruments that exactly one band of the pair plays.**

```text
Input     Output
3 4       16
5 2 1 7
3 6 1
```

Instruments 0, 1 and 2 are each split over 2 pairs, so they add 10, 4 and 2. Instrument 3 adds nothing. That gives 16.

## Understand The Problem

- `kit[i]` is a set of instruments written as bits.
- The XOR of two kits is exactly the set of instruments that only one of them has.
- Each unordered pair counts once.

> **Note:** The answer is a sum, so we may add it in any order, for example one instrument at a time.

## Coming Up With The Solution

### Example 1: four bands and one instrument

Let the bands be: plays, does not, plays, plays. So c = 3 and n = 4. The pairs with exactly one player are 3 · 1 = 3. With weight 5 the answer is 15.

**Why this example?** With one instrument you can check all six pairs by hand and see that only three differ.

### Brute force

XOR every pair of kits and add the weights of the set bits. For 100000 bands there are about 5 billion pairs.

### Optimal

Handle one instrument at a time. Count the `c` bands that play it. A pair gets its weight only if one band is among the `c` and the other among the `n - c`. So it adds `w[b] · c · (n - c)`. Sum this over all instruments in a 64-bit number.

## Writing The Solution

Read the input, call `totalDifference`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:band-kits-total-difference-sco-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: keeping `c` or the product in a 32-bit number. 50000 · 50000 already passes that limit.

**When a pair score is made of independent bits, count pairs per bit.**
