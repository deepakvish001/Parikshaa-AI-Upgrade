## Problem

**Count the pairs (start box, length up to n) whose clockwise reading is a palindrome.**

```text
Input   Output
121     5
```

On the wheel `121` the reading from box 3 is `11`, which crosses the end. It is the only lucky reading of length 2.

## Understand The Problem

- A reading may pass from box `n` to box `1`.
- Lengths stop at `n`, one full round.
- The answer can reach 10^10, so use 64 bits.

> **Note:** Start box and length decide a reading, and so do its middle point and length.

## Coming Up With The Solution

### Example 1: a wheel of equal digits and one other

On the wheel `4499`, the singles give 4. Length 2 gives `44` and `99`, but `49` and `94` fail. No reading of length 3 works: `449`, `499`, `994`, `944` all fail. But length 4 gives `4994` from box 2 and `9449` from box 4. The total is 8.

**Why this example?** It shows that a full round can be lucky from a start in the middle of a run.

### Brute force

Build every reading and compare it with its reverse, which costs about n^3 / 2 letter checks.

### Optimal

A reading lies inside the string written twice. Its middle is a letter or a gap, and on the circle there are exactly `2n` of those. Take the `2n` centres from `n` to `3n-1` of the doubled string with separators: each circle middle appears once, with at least `n` characters on both sides. Find all radii by reusing the mirrored radius inside the rightmost palindrome. A centre with radius `d` allows lengths `d`, `d-2`, and so on; keep only those up to `n`, with the same parity, and add their number.

## Writing The Solution

Read the input, call `wheelReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lucky-readings-on-round-wheel-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding all centres of the doubled string, which counts most readings twice.

**For a circle, double the string and count each middle point once.**
