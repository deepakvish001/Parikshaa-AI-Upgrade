On Uttarayan in Ahmedabad, Hetal flies a **kite train**: `n` kites, numbered `1` to `n`, tied one after another on a single long string. The kites are not tied in the order of their numbers. Kite `head` is tied first, nearest to Hetal's hand, and `next_k` is the kite tied right after kite `k` (further from her hand). For the last kite, `next_k = 0`.

Every kite flies at its own height `h_k`. For each kite, Hetal wants to know how far along the string she must look, away from her hand, to find a kite that flies **strictly higher**:

- the answer for kite `k` is the number of **links** from kite `k` to the **first** kite after it on the string that is strictly higher; the very next kite is 1 link away;
- a kite at the **same** height does not count;
- if no kite after kite `k` is higher, the answer is `0`.

**Print the answers for kites `1, 2, ..., n`, in the order of their numbers, on one line.**

Write a function `higherKiteGaps(head, nxt, h)` (in Python and C: `higher_kite_gaps`) that returns the answers.

There can be `6 · 10^4` kites. Walking along the string from every kite can take about `1.8 · 10^9` steps, which is too slow.
