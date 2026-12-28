A food delivery app compares restaurants by what people order there. For $n$ restaurants and $k$ dishes it keeps a table of orders: one **row** for each restaurant, one **column** for each dish. Many places never sell a dish at all, so the table has many zeros.

Turn each row into shares by dividing it by its own sum. For two restaurants with shares $p$ and $q$, imagine a **middle menu** $m$ that is half of each:

$$m_i = \frac{p_i + q_i}{2}$$

Their distance says how many bits the two are away from that middle menu:

$$d(p, q) = \sqrt{\frac{1}{2} \sum_{i=1}^{k} p_i \cdot \log_2 \frac{p_i}{m_i} + \frac{1}{2} \sum_{i=1}^{k} q_i \cdot \log_2 \frac{q_i}{m_i}}$$

A term whose $p_i$ (or $q_i$) is 0 counts as 0. So $d$ is 0 for equal shares and 1 for restaurants with no dish in common.

**Write `menu_distances(orders)`.** `orders` is an integer array of shape `(n, k)`. Return a float array of shape `(n, n)` whose entry `[a, b]` is the distance between rows `a` and `b`. Every entry must be a real number, never `nan`. Do not change the input.

One table can have 300 restaurants and 700 dishes, which is about 45,000 pairs. A plain Python loop over the dishes of every pair is too slow for that.

The program around your function reads the cases and prints the results.
