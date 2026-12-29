`m` different letters are all split into non-empty **bundles**; each letter is in exactly one, and the order of bundles does not matter. Then **exactly one bundle is chosen to go by express**, the others by ordinary post.

- An ordinary bundle of `k` letters can be packed in `c[k]` ways.
- The express bundle of `k` letters can be sealed in `e[k]` ways.

Results are different when the bundles differ, the express bundle differs, or some bundle is packed or sealed differently.

**For every `m` from 1 to `n`, count the results with `m` letters**, modulo `998244353`.

Write the function `expressPost(n, c, e)` (in Python and C: `express_post`) that returns the `n` counts. `c` and `e` have `n + 1` places, and place 0 is 0.
