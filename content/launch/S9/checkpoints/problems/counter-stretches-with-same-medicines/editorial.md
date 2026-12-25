## Problem

**Count the stretches in which each code is given as often as it is ordered.**

```text
Input     Output
4         3
5 8 9 9
8 5 9 2
```

In sample 1 the first two entries swap codes 5 and 8, so they are clean. Entry 3 matches by itself. Together entries 1..3 are clean too. Entry 4 orders 9 and gives 2, which is never made up, so the answer is 3.

## Understand The Problem

- The two lists are compared entry by entry only as a whole stretch, not one by one.
- How often each code appears matters, the order does not.
- The answer can be near 1.8 billion, so a 64-bit total is safe.

> **Note:** Parity is not enough: two extra bottles of one medicine are still a mistake.

## Coming Up With The Solution

### Example 1: a swap across two entries

Take ordered 4, 6 and given 6, 4. After one entry, code 6 is one up and code 4 is one down. After two entries everything is zero again, the same as before the start. So there is 1 clean stretch.

**Why this example?** No single entry is clean, so only the comparison of two moments finds it.

### Brute force

For each left end, extend to the right and update the difference of every code. It needs about 1.8 billion updates for 60000 entries.

### Optimal

Let the state after i entries be the differences of all codes. A stretch is clean exactly when the state before it equals the state after it. Storing whole states is too costly. So give every code a random-looking 64-bit weight and keep one number: add the weight of the given code, subtract that of the ordered one. Equal states give equal numbers, and different states almost never do. Count equal pairs, the start included.

## Writing The Solution

Read the input, call `matchingStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-stretches-with-same-me-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using XOR, which cannot see a difference of two.

**A multiset can be squeezed into one random sum.**
