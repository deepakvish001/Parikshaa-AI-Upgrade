A video-call company has `m` servers. A running call always sits on one server. Each minute it takes **exactly one hop** along a link that is open in that minute. A link goes one way, from server `i` to server `j`. A link from a server to itself means that the call may stay there.

The open links follow a **rota of `L` minutes**. Minute `1` uses table `1` of the rota, minute `2` uses table `2`, and so on. After table `L`, the rota starts again, so minute `L + 1` uses table `1`. In a table, character `j` of row `i` is `1` when the hop `i → j` is open.

The call starts on server `1` before minute `1`. A **route** is the list of servers the call visits, one hop a minute.

You get `q` questions. Each has `n` and `t`: **how many different routes of exactly `n` minutes end on server `t`?** Print each answer modulo `1000000007`. For `n = 0` there is one route, and it ends on server `1`.

Write the function `callRoutes(rota, queries)` (in Python and C: `call_routes`) that returns the answers in order.
