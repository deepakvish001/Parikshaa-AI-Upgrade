Choose a whole number for each rod so that every pan changes by exactly what it needs, with the least total work.

- There are `n` pans, numbered `1` to `n`, and `n` rods. Each rod joins two different pans, no pair twice, and all pans are connected.
- Pan `i` must change by exactly `d[i]` kg (negative: too heavy).
- For rod `j` choose a whole number `x[j]`. It adds `x[j]` kg to **both** its pans. Changes at a pan add up.
- The **work** is the sum of `|x[j]|`.

**Return the work followed by `x[1], ..., x[n]`.** If impossible, return only `-1`. Any least-work answer is accepted.

Write the function `fixPans(n, d, u, v)` (in Python and C: `fix_pans`).
