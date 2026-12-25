A long highway runs both ways from a district hospital, which stands at kilometre `0`. Positions on one side are positive and on the other side negative. There is an emergency help post at **every** position that is a multiple of `k`: `..., -2k, -k, 0, k, 2k, ...`.

One ambulance patrols the stretch from position `l` to position `r`, both ends included. The health officer wants at least `m` help posts inside the stretch. She can make the stretch longer: move the left end further left, or the right end further right, or both. Ends always stay on whole numbers. The posts themselves never move.

**Find the smallest total number of kilometres that must be added to the stretch.** If it already has `m` posts, the answer is `0`.

Answer `t` separate cases. Write the function `minExtension(l, r, k, m)` (in Python and C: `min_extension`) that returns the answer for one case. The answer can be larger than a 32-bit integer.
