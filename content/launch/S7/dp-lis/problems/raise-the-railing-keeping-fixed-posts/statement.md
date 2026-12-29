Change as few values as possible so that each is at least `g` more than the one before, with some values fixed.

There are `n` railing posts in a row, and post `i` has height `a[i]`. In the finished row, **each post must be at least `g` higher than the post before it**.

- You may recut a post to **any whole height**, even a negative one.
- If `f[i] = 1`, post `i` **cannot be changed**.

**Return the smallest number of posts to recut. If it cannot be done, print -1.**

Write the function `fewestRecuts(n, g, a, f)` (in Python and C: `fewest_recuts`) that returns the answer.
