A bus company keeps `r` routes. Each route is a linked list of `struct Stop` nodes, and routes are often shortened or removed. Memory that is no longer part of a route must be given back.

`struct Stop { int code; struct Stop *next; };`

**Write two functions.** Both return the first node of the route afterwards.

- `add_stop(head, code)` puts a new stop at the end. Get the node from `make_stop(code)`, which is written for you.
- `keep_first(head, k)` keeps only the first `k` stops and gives **every other node** to `drop_stop(node)`, also written for you. If the route has `k` stops or fewer, nothing changes. `keep_first(head, 0)` removes the whole route and returns `NULL`.

`make_stop` and `drop_stop` count the blocks in use, and the program prints that count after every request. At the end it calls `keep_first(route, 0)` for every route, so the last count must be 0.
