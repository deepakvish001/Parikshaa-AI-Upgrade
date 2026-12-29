Return the Jensen-Shannon distance between every pair of rows of an order table.

One **row** per restaurant, one **column** per dish; many zeros. Divide each row by its sum to get shares. For two rows $p$, $q$:

$$m_i = \frac{p_i + q_i}{2}$$

$$d(p, q) = \sqrt{\frac{1}{2} \sum_{i=1}^{k} p_i \cdot \log_2 \frac{p_i}{m_i} + \frac{1}{2} \sum_{i=1}^{k} q_i \cdot \log_2 \frac{q_i}{m_i}}$$

A term with $p_i$ (or $q_i$) equal to 0 counts as 0. So $d$ is 0 for equal shares and 1 for no dish in common.

**Write `menu_distances(orders)`.** `orders` is an integer array `(n, k)`.

**Return a float array `(n, n)`** with `[a, b]` the distance between rows `a` and `b`; never `nan`. Do not change the input.

A table can have 300 restaurants and 700 dishes (about 45,000 pairs), too many for a plain Python loop over dishes per pair. The surrounding program reads the cases and prints the results.
