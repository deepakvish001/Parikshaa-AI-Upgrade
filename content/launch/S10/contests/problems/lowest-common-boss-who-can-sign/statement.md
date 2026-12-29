For each request, find the lowest agent above both people who is allowed to sign it.

- `n` agents form a tree. Agent `1` is the head. Every other agent `i` reports to one boss `p[i]`, with `p[i] < i`.
- The **chain** of an agent is the agent, their boss, that boss's boss, and so on up to agent `1`.
- Agent `i` may sign a purchase of at most `limit[i]` rupees. Limits follow no order.

Each of the `q` requests has `a`, `b` and `x`. **Find the lowest agent who is on both chains and has `limit ≥ x`.** Lowest means farthest from the head. The chain of `a` includes `a`, so the answer can be `a` or `b`. If there is none, the answer is `-1`.

Write the function `lowestSigners(n, boss, limit, requests)` (in Python and C: `lowest_signers`) that returns one answer per request.
