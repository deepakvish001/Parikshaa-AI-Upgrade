A new bridge has a ramp with `n` railing posts in a row. Post `i` now has height `a[i]`. In the finished ramp, **each post must be at least `g` higher than the post before it**. The builder may recut a post to **any whole height**, even a negative one (measured from the deck mark). Some posts are already set in concrete: `f[i] = 1` means post `i` **cannot be changed**.

**Find the smallest number of posts to recut. If it cannot be done, print -1.**

Write the function `fewestRecuts(n, g, a, f)` (in Python and C: `fewest_recuts`) that returns the answer.
