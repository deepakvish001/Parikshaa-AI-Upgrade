A college app has one gateway that sends each request to a service. A route has a **pattern** like `/mess/*/menu`, a service name and a `limit`.

In a pattern, a word matches only the same word, `*` matches exactly one word, and `**` (only at the end) matches **one or more** words.

When several patterns match a path, compare them word by word from the left: at the first place where they differ, a word beats `*`, and `*` beats `**`.

A route accepts at most `limit` requests in the last `w` seconds: a request at time `t` is allowed if the route has accepted fewer than `limit` requests at times greater than `t - w`. **A request goes to the best matching route that still has room**; a full route is skipped, not the end of the search. Only the route that takes the request counts it.

Write the class `Router(w)` with these commands:

- `ADD pattern service limit`: answer `ADDED`, or `REPLACED` if this exact pattern exists (new service and limit, and its count starts again from zero).
- `DEL pattern`: answer `DELETED`, or `ERR not_found`. Only this exact pattern is removed.
- `CALL t path`: answer the service name; `ERR no_route` if no pattern matches; `ERR limit` if some match but all are full.
