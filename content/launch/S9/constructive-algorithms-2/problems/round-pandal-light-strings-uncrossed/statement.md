**Give at most `n` bundles of strings so that every pole `i` has exactly `d[i]` strings, with no two strings crossing, or say that it cannot be done.** Any valid answer is accepted.

- `n` poles stand in a circle, numbered `1` to `n` in order.
- Every string joins two **different** poles and is pulled straight across.
- Strings that only meet at a pole do not cross, and many strings may join the same two poles side by side.
- Strings between the same two poles form one **bundle**.

Write the function `hangStrings(n, d)` (in Python and C: `hang_strings`) that returns triples `(u, v, t)`: `t` strings between poles `u` and `v`; or `None` (in other languages: see the starter) when it is impossible.
