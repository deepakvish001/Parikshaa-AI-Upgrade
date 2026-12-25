## Problem

**Count colour plans in which every bed gets a new colour for itself.**

```text
Input     Output
4         3
1 1 2 3
1 2 2 3
```

The old colours are 1, 1, 2, 3 and the pots are 1, 2, 2, 3. There are 3 plans: 2 2 3 1, 2 3 1 2 and 3 2 1 2.

## Understand The Problem

- Pots of one colour are alike.
- A bed is bad if it gets the colour it had.
- The colours of this year can have other counts than last year's.

> **Note:** With all colours different and the same set both years this is the number of derangements.

## Coming Up With The Solution

### Example 1: two colours, two beds each

Beds had 1 1 2 2 and the pots are 1 1 2 2. Both beds of colour 1 must get colour 2, so there is exactly one plan: 2 2 1 1.

**Why this example?** It shows that repeated colours cut the count far below the count of derangements of 4.

### Brute force

Try all n! orders of the pots and remove repeats. It dies around n = 10.

### Optimal

Make all pots different for a moment. Inclusion-exclusion over the set of bad beds gives: sum of (-1)^j · R(j) · (n - j)!, where R(j) counts the ways to pick j beds and give each a different pot of its old colour. Beds and pots of different colours are independent, so R is the product over colours of the polynomials with terms C(a, j) · C(b, j) · j!. Multiplying them costs O(n^2) in all, since the degrees add up to at most n. Finally divide by b! for every pot colour, because plans ignore which pot of a colour is where.

## Writing The Solution

Read the input, call `countReplantings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:replanting-beds-with-new-colou-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: dividing by the counts of old colours instead of the pots.

**Count with distinct items first, then divide out the copies.**
