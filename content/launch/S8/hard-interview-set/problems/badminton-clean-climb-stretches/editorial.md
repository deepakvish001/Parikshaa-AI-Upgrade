## Problem

**Count the stretches that start strictly lowest and end strictly highest, with at least L matches.**

```text
Input         Output
6 3           6
3 5 4 6 7 8
```

With ratings 3, 5, 4, 6, 7, 8 and L = 3, the ends at matches 4, 5 and 6 give 1, 2 and 3 climbs. Together 6.

## Understand The Problem

- A climb is a run of neighbouring matches.
- Both ends are strict: no other rating may equal them.
- Stretches shorter than `L` do not count.

> **Note:** A single match never counts, since `L` is at least 2.

## Coming Up With The Solution

### Example 1: a dip in the middle

Ratings 2, 6, 4, 7 with L = 2. Climbs are 2 6, then 2 6 4 7, then 4 7. The group 6 4 does not rise at the end and 2 6 4 ends lower than 6.

**Why this example?** It shows that a later high value can absorb earlier ups and downs.

### Brute force

From each start walk right, keeping the largest so far. On a rising run of 100000 ratings that is five billion steps.

### Optimal

Fix the end `j`. The start must come after the last earlier rating that is at least `r[j]`; call that the wall. The start must also be lower than every rating after it up to `j`. Those positions are exactly what a rising minimum stack holds. So count the stack entries after the wall and at most `j - L + 1`, with two binary searches. Keep a second stack to find the wall.

## Writing The Solution

Read the input, call `countClimbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badminton-clean-climb-stretche-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping equal values from the high stack, or keeping the total in 32 bits.

**When both ends must be extreme, one stack finds the barrier and the other holds the candidates.**
