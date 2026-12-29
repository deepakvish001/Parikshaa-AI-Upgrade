For each kite on a string, find how many links away the first strictly higher kite is.

`n` kites, numbered `1` to `n`, are tied one after another on one string, not in number order. Kite `head` is first, nearest the hand, and `next_k` is the kite after kite `k`; the last has `next_k = 0`. Kite `k` flies at height `h_k`.

- The answer for kite `k` is the number of **links** to the **first** kite after it that is strictly higher; the very next kite is 1 link away.
- The **same** height does not count.
- If no later kite is higher, the answer is `0`.

**Print the answers for kites `1, 2, ..., n`, in number order, on one line.**

Write `higherKiteGaps(head, nxt, h)` (in Python and C: `higher_kite_gaps`). There can be `6 · 10^4` kites, so walking from every kite (about `1.8 · 10^9` steps) is too slow.
