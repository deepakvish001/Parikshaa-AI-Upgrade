There are `m` queries and very many keys, each with a value. The keys arrive in **chunks**, and a chunk is thrown away once it has been read. What you know about some keys must fit into one float array of shape `(m, e + 2)`, the **state**; `e` is the number of values a key carries. What stands in it is up to you.

In the end each query $q$ needs the exact softmax over all keys, with no scaling:

$$Z = \sum_{s} \exp(q \cdot k_s), \qquad o = \frac{1}{Z} \sum_{s} \exp(q \cdot k_s) \, v_s$$

**Write three functions.**

- `summary(Q, K, V)` returns the state of one chunk. `Q` has shape `(m, d)`, `K` has shape `(c, d)`, `V` has shape `(c, e)`. A chunk may be empty: `c = 0`.
- `merge(a, b)` returns the state of all keys behind `a` and `b` together. Either may stand for no keys at all.
- `finish(state)` returns an array of shape `(m, e + 1)`: first $\log Z$ (the natural logarithm), then the `e` numbers of $o$. It is called once, for all keys; there is at least one.

A dot product $q \cdot k_s$ can be anything from `-20000` to `20000`, so neither $Z$ nor a single term of it needs to fit into a float.

The program around your functions decides the order. It keeps a pile of states: after each chunk it puts your summary on top, then it takes the two top states off, the lower one as `a`, and puts their merge back, as many times as the input says. At the end it merges whatever is left in the same way. If a state has a different shape, it stops with a message.
