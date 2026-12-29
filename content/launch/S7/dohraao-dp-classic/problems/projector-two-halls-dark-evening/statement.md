Decide which hall has the only projector on each of `n` evenings, for the largest total earning.

- On evening `i`, hall 1 earns `x[i]` rupees and hall 2 earns `y[i]` rupees with the projector. Only that hall earns.
- Before evening 1 it is put in either hall, for free.
- On a later evening it may be **moved** to the other hall. That takes the whole evening, so **nothing is earned**, and from the next evening it works there.
- It may be moved **at most `k` times**.

**Return the largest total earning.**

Write the function `mostEarned(k, x, y)` (in Python and C: `most_earned`) that returns this amount.
