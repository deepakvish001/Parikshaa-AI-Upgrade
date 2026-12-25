Your phone has no space left. You must free **at least `S` MB** so that an update can install. There are `n` apps.

For each app you pick **exactly one** of these:

- **keep** it: frees 0 MB and you lose nothing,
- **clear its cache**: frees `c[i]` MB and you lose `u[i]` comfort points,
- **delete** it: frees `s[i]` MB and you lose `v[i]` comfort points. Deleting removes the cache too, so it frees `s[i]` in all, not `c[i] + s[i]`.

**Find the smallest total of comfort points you must lose to free at least `S` MB.** If even deleting everything is not enough, the answer is `-1`.

Write the function `leastLoss(S, c, u, s, v)` (in Python and C: `least_loss`) that returns it.
