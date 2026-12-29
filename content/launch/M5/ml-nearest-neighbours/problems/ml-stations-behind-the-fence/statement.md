Build a k-d tree of `n` stations and find the `k` nearest to each phone, counting the nodes visited. Every node holds **one** station and a **fence** that cuts the map at its value on one axis.

**Building.** A node at depth $h$ (root has depth 0) uses axis $a = h \bmod d$. Sort its stations by their value on axis $a$; equal values go by the smaller index. With $s$ stations, the one at place $\lfloor s/2 \rfloor$ (from 0) stays in the node. Those before it go to the left child, those after it to the right child. No stations, no child.

**Searching** for a phone $q$. Stations are ranked by (squared distance, index), smaller first, and the best `k` met so far are kept. Start at the root. At a node with station $x$:

1. The node counts as **visited**. Offer $x$ to the best `k`.
2. Go to the near child first: left if $q_a < x_a$, otherwise right.
3. Coming back, go to the other child only if fewer than `k` stations are kept, or the fence is not farther than the worst station kept **now**, whose squared distance is $w$:

$$(q_a - x_a)^2 \le w$$

A child that does not exist is not visited.

**Write `stations_by_tree(S, Q, k)`.** `S` is an integer array of shape `(n, d)` with the stations and `Q` one of shape `(m, d)` with the phones. **Return an integer array** of shape `(m, k)` with the indices of the `k` nearest stations in rank order, **and an array** of length `m` with the number of nodes visited. Do not change the inputs.
