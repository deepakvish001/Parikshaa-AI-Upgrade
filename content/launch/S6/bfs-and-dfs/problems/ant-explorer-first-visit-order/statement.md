**Print the chambers in the order an ant first enters them**, starting with chamber `1`. This list is its diary.

There are `n` chambers and `m` two-way tunnels. The ant starts in chamber `1` and follows these rules:

- In a chamber, it looks for neighbouring chambers it has **never visited**. If there are some, it walks to the one with the **smallest number**.
- If there are none, it walks back along the tunnel by which it first came in.
- It stops when it is back in chamber `1` and chamber `1` has no unvisited neighbour.

Write `visitOrder(n, u, v)` (in Python and C: `visit_order`). Tunnel `i` joins `u[i]` and `v[i]`.
