Compute exact softmax attention when the keys and values arrive in **chunks** and each chunk is thrown away once read.

There are `m` queries and very many keys, each with `e` values. What you know about some keys must fit into one float array of shape `(m, e + 2)`, the **state**; its contents are up to you. Each query $q$ needs the exact softmax over all keys, with no scaling:

$$Z = \sum_{s} \exp(q \cdot k_s), \qquad o = \frac{1}{Z} \sum_{s} \exp(q \cdot k_s) \, v_s$$

**Write three functions.**

- `summary(Q, K, V)` returns the state of one chunk. `Q` has shape `(m, d)`, `K` has shape `(c, d)`, `V` has shape `(c, e)`. A chunk may be empty: `c = 0`.
- `merge(a, b)` returns the state of all keys behind `a` and `b` together. Either may stand for no keys at all.
- `finish(state)` returns an array of shape `(m, e + 1)`: first $\log Z$ (the natural logarithm), then the `e` numbers of $o$. It is called once, for all keys; there is at least one.

$q \cdot k_s$ lies from `-20000` to `20000`, so $Z$ or one term of it may not fit into a float.

The surrounding program keeps a pile of states: after each chunk it puts your summary on top, then merges the two top states (lower one as `a`), as often as the input says. At the end it merges what is left. A wrong state shape stops it.
