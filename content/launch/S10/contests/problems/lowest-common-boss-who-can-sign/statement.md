An IT helpdesk has `n` agents. Agent `1` is the head. Every other agent `i` reports to one boss `p[i]`, and `p[i] < i`. The **chain** of an agent is the agent, then their boss, then the boss of that boss, and so on up to agent `1`.

Agent `i` may sign a purchase of at most `limit[i]` rupees. Limits follow no order: a boss can have a smaller limit than a person who reports to them.

Each of the `q` requests has three numbers `a`, `b` and `x`: agents `a` and `b` need a purchase of `x` rupees together. **Find the lowest agent who is on both chains and may sign it** (`limit ≥ x`). Lowest means farthest from the head. The chain of `a` includes `a`, so the answer can be `a` or `b`. If no such agent exists, the answer is `-1`.

Write the function `lowestSigners(n, boss, limit, requests)` (in Python and C: `lowest_signers`) that returns one answer per request.
