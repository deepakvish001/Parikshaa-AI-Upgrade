An anthill has `n` chambers and `m` two-way tunnels. An explorer ant starts in chamber `1` and follows one fixed habit:

- When it stands in a chamber, it looks for the neighbouring chambers it has **never visited**. If there are some, it walks to the one with the **smallest number**.
- If there are none, it walks back along the tunnel by which it first came in.
- It stops when it is back in chamber `1` and chamber `1` has no unvisited neighbour.

The ant writes a chamber in its diary the first time it enters it, starting with chamber `1`.

**Print the diary.**

Write the function `visitOrder(n, u, v)` (in Python and C: `visit_order`). Tunnel `i` joins `u[i]` and `v[i]`.
