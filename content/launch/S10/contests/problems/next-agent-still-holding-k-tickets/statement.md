Keep the open ticket counts of `n` agents in a row, and find loaded agents.

Agent `i` has `t[i]` open tickets at the start. There are `q` events, in order:

- `1 l r v`: every agent from `l` to `r` gets `v` new tickets.
- `2 l r v`: every agent from `l` to `r` closes `v` tickets. An agent with fewer than `v` closes all of them and stays at `0`.
- `3 p k`: start at seat `p` and walk towards larger seats. **Find the first agent `i ≥ p` who has at least `k` open tickets now**, or `-1` if there is none.

Write the function `nextLoaded(tickets, events)` (in Python and C: `next_loaded`) that returns the answers of all events of type `3`, in order.
