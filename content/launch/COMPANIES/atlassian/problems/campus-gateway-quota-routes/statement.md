Build a router that sends each request to the best matching route that still has room. A route has a **pattern** like `/mess/*/menu`, a service name and a `limit`.

A word matches only itself, `*` matches exactly one word, and `**` (only at the end) matches **one or more** words. Between matching patterns, at the first word from the left where they differ, a word beats `*`, and `*` beats `**`.

A request at time `t` is allowed on a route that accepted fewer than `limit` requests at times greater than `t - w`. **It goes to the best matching route with room**; full routes are skipped. Only that route counts it.

Write the class `Router(w)`:

- `ADD pattern service limit`: `ADDED`, or `REPLACED` if this exact pattern exists (new service and limit, count restarts from zero).
- `DEL pattern`: `DELETED`, or `ERR not_found`. Only this exact pattern is removed.
- `CALL t path`: the service name; `ERR no_route` if no pattern matches; `ERR limit` if all matching ones are full.
