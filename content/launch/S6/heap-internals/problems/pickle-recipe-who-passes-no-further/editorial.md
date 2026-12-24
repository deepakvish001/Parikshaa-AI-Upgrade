## Problem

**Count the members in the branch of `k` who teach nobody, when `n` can be huge.**

```text
Input   Output
40 2    12
```

With n = 40, members 21 to 40 teach nobody. The branch of 2 has rows 2, 4 to 5, 8 to 11, 16 to 23 and 32 to 40. The counted parts are 21 to 23 and 32 to 40, so 12.

## Understand The Problem

- A member teaches nobody when `2i > n`, that is when `i > n / 2`.
- The branch includes `k` itself.
- `n` is up to 10^15, so members cannot be visited one by one.

> **Note:** The branch is not the same depth everywhere. Some members who teach nobody sit one row above the lowest row.

## Coming Up With The Solution

### Example 1: a branch that ends in two rows

Take n = 12 and k = 3. Member 3 teaches 6 and 7. Member 6 teaches 12 only, and 7 teaches nobody. The ones who teach nobody are 12 and 7, so the answer is 2.

**Why this example?** The two answers come from different rows, so a solution that looks at the last row alone fails.

### Brute force

Take each member above n / 2, halve the number until it is at most k and check for k. This needs about n steps, which is hopeless for 10^15.

### Optimal

The children of the run `low..high` are the run `2 low .. 2 high + 1`. Start with `k..k`. In each row cut the run at `n`, and add how many of its numbers are greater than `n / 2`. Stop when `low > n`. There are about 50 rows.

## Writing The Solution

Read the input, call `endMembers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pickle-recipe-who-passes-no-fu-run]]

The time complexity is O(log n) and the extra space is O(1).

Common mistake: counting the whole branch, or only its last row. Use 64 bit numbers in C, C++ and Java.

**In a complete binary tree a whole branch can be described by two numbers per row.**
