A weather app has `n` stations and must find the `k` nearest to a phone without looking at all of them. It keeps the stations in a tree. Every node holds **one** station and a **fence**: it cuts the map at that station's value on one axis.

**Building.** A node at depth $h$ (the root has depth 0) uses the axis $a = h \bmod d$. Sort its stations by their value on axis $a$; equal values go by the smaller index. With $s$ stations, the one at place $\lfloor s/2 \rfloor$ (counted from 0) stays in the node. Those before it go to the left child, those after it to the right child. No stations, no child.

**Searching** for a phone $q$. Stations are ranked by (squared distance, index), smaller first, and the best `k` met so far are kept. Start at the root. At a node with station $x$:

1. The node counts as **visited**. Offer $x$ to the best `k`.
2. Go to the near child first: left if $q_a < x_a$, otherwise right.
3. Coming back, go to the other child only if fewer than `k` stations are kept, or if the fence is not farther than the worst station kept **now**, whose squared distance is $w$:

$$(q_a - x_a)^2 \le w$$

A child that does not exist is not visited.

**Write `stations_by_tree(S, Q, k)`.** `S` is an integer array of shape `(n, d)` with the stations and `Q` one of shape `(m, d)` with the phones. Return an integer array of shape `(m, k)` with the indices of the `k` nearest stations in rank order, and an array of length `m` with the number of nodes visited. Do not change the inputs.
