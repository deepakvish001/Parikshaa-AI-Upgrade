## Problem

**Score every `k` by how well its smoothed letter model expects the names kept aside, and return the best one.**

```text
Input     Output
1         0.500000
1 1 3     14.247807 9.994443 18.499249
aa
a
1 0.5 2
```

Only two pairs are needed. With `k = 0.5` the model still trusts its counts most, so the score 9.99 is the lowest of the three.

## Understand The Problem

- The score list keeps the order of `ks`.
- 27 is the number of things that can come next. The start mark never comes next.
- Without train names every positive `k` gives $1/27$ everywhere: the score is 27.

> **Note:** On the train names themselves, `k = 0` always looks best. That is why the names must be kept aside.

## Coming Up With The Solution

### Example 1: one row by hand

After some letter the counts are 3 for `u` and 1 for `a`, so $T = 4$. With $k = 0.2$ the bottom is $4 + 5.4 = 9.4$. Then `u` has 3.2/9.4, about 0.34, and an unseen letter has 0.2/9.4, about 0.02. Two seen and 25 unseen things add up to 1.

**Why this example?** It shows that the 27 is what makes the row add up to 1.

### Brute force

For each `k`, walk through all dev names again. With 50 values and 300,000 letters that is 15 million logs in a loop.

### Optimal

The same pairs come again and again. Count the pairs of `train` in one 27 by 27 table and those of `dev` in another. For each `k` take the log of the probability only in cells that `dev` uses, multiply by how often it uses them, and add. If one of them is 0, the score is infinity.

## Writing The Solution

Read the input, call `best_k`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(letters + 27^2 * q) and the extra space is O(letters + 27^2).

Common mistake: Summing over the whole table with `k = 0`. A cell nobody uses gives 0 times infinity, which is `nan`.

**Learn the counts on one list and choose `k` on another.**
