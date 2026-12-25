## Problem

**Choose a direction for each of the n turns so that the dot ends at notch t, with as few anticlockwise turns as possible.**

```text
Input    Output
5 20 3   2
         5 1
```

The clockwise total is 15. We want notch 3 on a wheel of 20, so 12 must disappear. That means turns with sum 6 are flipped: 5 and 1.

## Understand The Problem

- Turn `i` moves the dot by `i`; only its direction is free.
- Only the final notch matters, so totals are compared modulo `m`.
- The list you print holds only the anticlockwise turns.

> **Note:** Flipping turn i changes the total by 2i, not by i.

## Coming Up With The Solution

### Example 1: an odd wheel

Take n = 3, m = 3, t = 2. All clockwise gives 6. The gap is (6 - 2) mod 3 = 1, which is odd. The wheel has 3 notches, so the gap 4 is the same thing. Now k = 2: flip turn 2. The total is 1 - 2 + 3 = 2.

**Why this example?** It shows that an odd gap is not the end when the number of notches is odd.

### Brute force

Try all sets of anticlockwise turns from small to large. There are 2^n of them, so it dies long before n = 100000.

### Optimal

Let S = n(n+1)/2. Flipping turns with sum k gives S - 2k. So 2k must equal S - t modulo m. Take need = (S - t) mod m. If it is odd, add m when m is odd; when m is even there is no answer. Then k = need / 2 is the smallest choice, and it must not exceed S. Every k up to S can be made from 1..n. Walking from n down and taking each number that still fits uses the fewest numbers. A smaller k never needs more numbers, so this k is also the best one.

## Writing The Solution

Read the input, call `turnWheel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:potter-wheel-reach-painted-not-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping S in a 32-bit integer. For n = 100000 it is about 5 billion.

**Count flips from the all-plus state; then a sign problem becomes a subset sum of 1..n.**
