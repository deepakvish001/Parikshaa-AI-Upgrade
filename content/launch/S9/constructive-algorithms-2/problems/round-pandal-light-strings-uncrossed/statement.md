A round pandal has `n` poles standing in a circle, numbered `1` to `n` in order around it. For Navratri, pole `i` must have **exactly `d[i]`** light strings tied to it.

Every string joins two **different** poles and is pulled straight across the pandal. **No two strings may cross.** Strings that only meet at a pole do not cross, and many strings may join the same two poles side by side.

Strings between the same two poles are bought as one **bundle**. **Give at most `n` bundles that satisfy every pole, or say that it cannot be done.** Any valid answer is accepted.

Write the function `hangStrings(n, d)` (in Python and C: `hang_strings`) that returns triples `(u, v, t)`: `t` strings between poles `u` and `v`; or `None` (in other languages: see the starter) when it is impossible.
