## Problem

**Count the pairs of diary notes that are independent.**

```text
Input   Output
4 4     4
1111
1001
0101
0001
```

Notes 1 and 2 are each yes on 2 of 4 days and together on 1, and 1 × 4 = 2 × 2. Note 4 is yes every day, which gives three more pairs. The total is 4.

## Understand The Problem

- Each line is one day, and each position in it is one note.
- A day is picked with equal chance, so a probability is a count of days divided by `n`.
- A note that is never yes, or always yes, is independent of every other note.

> **Note:** Independent does not mean "never together". Notes that never happen together usually depend on each other.

## Coming Up With The Solution

### Example 1: two notes over ten days

Take 10 days. Note A is yes on 5 days, note B on 4 days, and both on 2 days. Then `P(A) × P(B) = 0.5 × 0.4 = 0.2`, and `P(A and B) = 0.2`. With integers: `2 × 10 = 20` and `5 × 4 = 20`, so they are independent. If both were on 3 days, `30` is not `20`.

**Why this example?** It shows the same test once with probabilities and once with whole numbers.

### Brute force

For each pair, count the days again and build the three fractions. With at most 190 pairs this is correct, and only slower because of the fraction work.

### Optimal

Count the yes days of every note. For each pair count the common days `c` and check `c * n == a * b`. It is the rule `c / n = (a / n) × (b / n)` multiplied by `n × n`, so nothing is rounded.

## Writing The Solution

Read the input, call `countFreePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-diary-unrelated-not-run]]

The time complexity is O(n · m²) and the extra space is O(n · m).

Common mistake: comparing decimal numbers with `==`. `0.1 * 0.3` is not stored exactly, so a true pair can be missed.

**To compare probabilities exactly, cross multiply and stay with integers.**
