Count the routes of exactly `n` minutes when the open links repeat on a rota.

- There are `m` servers. A call sits on one server and takes **exactly one hop** each minute along a link open in that minute. A link goes one way, from server `i` to `j`; a self link means the call may stay.
- The rota lasts `L` minutes. Minute `1` uses table `1`, minute `2` table `2`, and so on. Minute `L + 1` uses table `1` again. Character `j` of row `i` is `1` when hop `i → j` is open.
- The call starts on server `1` before minute `1`. A **route** is the list of servers visited.

You get `q` questions with `n` and `t`. **How many different routes of exactly `n` minutes end on server `t`?** Print each modulo `1000000007`. For `n = 0` there is one route, ending on server `1`.

Write the function `callRoutes(rota, queries)` (in Python and C: `call_routes`) that returns the answers in order.
