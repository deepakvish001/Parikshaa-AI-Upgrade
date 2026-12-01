At the Itarsi yard, the rake of the Narmada Express stands behind its engine. It has `n` coaches, and each coach has a number painted on it, from `1` to `n`. The numbers say nothing about the order: coach `1` can be anywhere in the rake.

The yard keeps the order as a chain of links. `h` is the number of the coach coupled right behind the engine. For every coach `i`, `next[i]` is the number of the coach coupled behind coach `i`, or `0` if coach `i` is the last one.

It is the Diwali rush, so the yard master Sharma ji adds `q` extra coaches, one at a time. The `k`-th extra coach gets the number `n + k`. Each order is one number `x`:

- if `x ≥ 1`, the new coach is coupled **right behind coach `x`**, between coach `x` and the coach that was behind it;
- if `x = 0`, the new coach is coupled **right behind the engine**, in front of the coach that is first now.

Coach `x` is always already in the rake: one of the first `n` coaches, or an extra coach added earlier.

**After all `q` orders, print the coach numbers from the engine to the end of the rake.**

Write a function `insertAfter(nxt, head, x, c)` (in Python and C: `insert_after`) that couples the new coach `c` as order `x` says and returns the number of the coach that is first after the change. You may build real nodes with pointers or references, or keep the links in the array `nxt` as the input gives them; the array is the CP way from the lesson, where an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** Two links change for every new coach. Do them in the right order: first the new coach takes over the coach behind `x`, then `x` points to the new coach. The other order loses the rest of the rake.
