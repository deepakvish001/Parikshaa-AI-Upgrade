## Problem

**List the starts at which every known pulse value plus one common shift equals the reading.**

```text
Input         Output
6 3           2
5 7 9 4 6 8   1 4
3 0 7
```

Only starts 1 and 4 need the same shift at both known places.

## Understand The Problem

- A lost value puts no condition on its reading.
- The shift `c` is chosen again for every start and may be negative.
- With one known value every start matches.

> **Note:** Because of the lost values, comparing neighbouring differences or using a prefix function does not work.

## Coming Up With The Solution

### Example 1: a pulse with a hole

Take readings 6, 8, 3, 5 and the pulse 1, 3. At start 1 the differences are 5 and 5, a match. At start 2 they are 7 and 0, no match. At start 3 they are 2 and 2, a match.

**Why this example?** It shows that the shift changes from start to start.

### Brute force

At each start take c from the first known value and compare all of them. That is up to n times m steps, about 2.5 billion here.

### Optimal

Let w be 1 at known places and 0 at lost ones. For a start, c is fixed by the first known place. The pulse appears exactly when the sum of w (s - t - c)^2 is 0, since no term is negative. Opened, the sum needs the sliding products of w with s squared, of w t with s, and of w with s, plus three sums over the pulse alone. A sliding product is one polynomial multiplication with one array reversed, done by FFT. All values are small integers, so rounding is exact.

## Writing The Solution

Read the input, call `findPulse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pulse-shape-found-despite-gain-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the differences without squaring them. Then errors of opposite sign cancel.

**Squares turn "all equal" into one number that fast multiplication can compute.**
