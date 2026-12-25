## Problem

**Count the lots from which one crate can be removed so that the rest divides by `m`.**

```text
Input     Output
4 3       8
1 2 3 5
```

In `1 2 3 5` with `m` = 3 there are four single lots and four longer fair lots, 8 in all.

## Understand The Problem

- Removing crate `c` works when the lot's total and `c` leave the same remainder modulo `m`.
- So the question is whether the total's remainder appears among the crates of the lot.
- A lot is counted once.

> **Note:** Counting pairs of lot and thrown crate is easier, but it is not what is asked.

## Coming Up With The Solution

### Example 1: two crates that both work

Take weights `2 5 2` with `m` = 7. The whole lot totals 9, remainder 2. Two crates have remainder 2, so two choices work, yet the lot counts once.

**Why this example?** It shows the double count that a simple sum over thrown crates makes.

### Brute force

Try every start and extend, keeping the set of remainders inside. With 100000 crates that is 5 billion steps.

### Optimal

Let `P` be the prefix sums modulo `m`. The lot after position `j` up to `r` is fair when `v = P[r] - P[j]` is the remainder of a crate after `j`. That is the same as saying `j` lies before the last crate of remainder `v` seen up to `r`. When a crate of remainder `v` arrives, save a copy of the counts of all earlier prefix remainders for `v`. At each end, for every `v`, add the saved count of the prefix remainder `P[r] - v`. A given start has one total, hence one `v`, so nothing is counted twice. The cost is `n` times `m`.

## Writing The Solution

Read the input, call `fairLots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-crate-for-the-gulls-run]]

The time complexity is O(n · m) and the extra space is O(m²).

Common mistake: adding the copy into the saved counts instead of replacing it, which counts a lot once per matching crate.

**Ask for each start whether a good element exists, and answer it with the last occurrence.**
