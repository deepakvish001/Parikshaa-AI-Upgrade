**Find the smallest total kilometres to add to the stretch `l` to `r` so that it holds at least `m` help posts.** If it already does, the answer is `0`.

- A highway runs both ways from kilometre `0`, positive on one side and negative on the other.
- A post stands at **every** multiple of `k`: `..., -2k, -k, 0, k, 2k, ...`.
- Both ends of the stretch are included.
- You may move the left end further left, the right end further right, or both. Ends stay whole numbers.

Answer `t` cases. Write the function `minExtension(l, r, k, m)` (in Python and C: `min_extension`) for one case. The answer can exceed a 32-bit integer.
