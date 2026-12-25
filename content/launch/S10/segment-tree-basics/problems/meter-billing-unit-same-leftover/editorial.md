## Problem

**Find the largest divisor that leaves the same remainder for every reading in a range, while readings change.**

```text
Input        Output
4 3          6
5 17 29 47   2
2 1 4
1 2 19
2 1 3
```

5, 17, 29 and 47 all leave remainder 5 when divided by 6. No larger number does this, because 6 is the gcd of 12, 12 and 18.

## Understand The Problem

- A type 1 event sets one reading. A type 2 event asks about meters `l` to `r`.
- The remainder itself may be any number, not only 0.
- Answer 0 means that all readings in the range are equal.

> **Note:** The readings change one at a time, so we need a structure that can be updated and asked again quickly.

## Coming Up With The Solution

### Example 1: four readings

Take 4, 19, 34, 64. The differences are 15, 15 and 30, and their gcd is 15. Each reading leaves remainder 4 when divided by 15. If the last reading becomes 50, the differences are 15, 15 and 16, and the gcd drops to 1.

**Why this example?** One change turns a large answer into the smallest possible one, so old results cannot be kept.

### Brute force

For each question take the gcd of every reading minus the first one. A range has up to 20000 readings and there are up to 20000 questions, which is 400 million gcd steps.

### Optimal

Two numbers have the same remainder by `u` exactly when `u` divides their difference. All readings of the range agree when `u` divides every neighbour difference inside it, because any other difference is a sum of these. So the answer is the gcd of the differences at positions `l` to `r - 1`. A gcd can be merged from two halves, so put the differences in a segment tree. Changing meter `i` changes only the differences on its left and right.

## Writing The Solution

Read the input, call `billingUnits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meter-billing-unit-same-leftov-run]]

The time complexity is O((n + q) · log n · log V) and the extra space is O(n).

Common mistake: taking the gcd of the readings. That only finds `u` with remainder 0.

**Turn equal remainders into differences, and then the gcd tree does the rest.**
