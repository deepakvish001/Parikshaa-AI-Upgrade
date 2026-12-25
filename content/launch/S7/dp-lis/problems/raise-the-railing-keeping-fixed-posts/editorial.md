## Problem

**Recut as few posts as possible so each is at least `g` above the one before, never touching fixed posts.**

```text
Input           Output
6 2             2
3 5 4 9 20 13
0 1 0 0 0 1
```

Subtracting `i·g` from the heights shows which posts agree with each other. The fixed posts 2 and 6 agree, posts 1 and 4 fit around them, and posts 3 and 5 do not.

## Understand The Problem

- `f[i] = 1` posts keep their height.
- A new height may be any whole number.
- The answer counts recut posts.

> **Note:** With no fixed post the answer is never -1.

## Coming Up With The Solution

### Example 1: a fixed post that cuts the best chain

Take g = 1, heights 1, 2, 3, 9, 5 and post 4 fixed. After subtracting positions (from 0) we get 1, 1, 1, 6, 1. The first three stay. Post 5 is below the fixed value 6, so it is recut: answer 1.

**Why this example?** Without the fixed post the best plan would recut post 4 instead.

### Brute force

Try every set of kept posts containing the fixed ones. That doubles with every free post.

### Optimal

Two kept posts agree when `a[j] - a[i]` is at least `(j - i)·g`, which means `b[i] ≤ b[j]`. So keep the largest non-decreasing set of `b` that holds every fixed value. Fixed values that go down make it impossible. Each segment between them is independent: use only values inside its two bounds and take their longest chain.

## Writing The Solution

Read the input, call `fewestRecuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:raise-the-railing-keeping-fixe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: finding the longest chain first and hoping it contains the fixed posts.

**Forced items split the problem into independent bounded pieces.**
