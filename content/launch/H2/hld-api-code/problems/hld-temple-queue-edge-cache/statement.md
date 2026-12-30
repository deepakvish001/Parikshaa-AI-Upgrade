**Write a class `Edge`, a cache near the pilgrims that answers page requests for a hill temple's site and calls the origin server only when the rules say so.**

The program makes one `Edge(fetch, refresh)` and calls `get(now, path, headers)`. `now` is in seconds and never goes back; `headers` is a dict. Return `(mark, body)`.

**Two ways to the origin.** `fetch(path, headers)` returns a response at once. `refresh(path, headers, done)` returns nothing; the program calls `done(now, response)` later; `response` is `None` if the refresh failed.

**A response** is a dict: `body`, `max_age`, `swr` (both in seconds), `vary` (a list of header names) and `no_store` (true or false).

**Which copy fits.** A copy answers a request for the same path that has the same value for each header in `vary`; a missing header equals only a missing one. Names and values are compared exactly as written. All responses of a path have the same `vary`.

**`get`** looks at the copy's age, `now` minus the time it was stored:

- age `< max_age`: return `hit` and its body.
- else, age `< max_age + swr`: return `stale` and its body. Also call `refresh` for this request, unless one for this copy is still on its way.
- else, or without a copy: remove the old copy, call `fetch`, store the response at `now`, and return `miss` and its body.

**When `done` comes:** if a miss has removed that copy in the meantime, ignore the response. If it is `None`, the copy stays as it is, and the next stale answer starts a new refresh. Otherwise the response replaces the copy, stored at the `now` that `done` was given.

**`no_store`:** never store such a response. From a refresh, it still removes the old copy.

**In Java, C++ and JavaScript.**

- `headers` is a map of strings: `Map<String, String>` in Java, `map<string, string>` in C++, a `Map` in JavaScript (`headers.get(name)`).
- A response keeps the names of the statement: `response.max_age()` in Java, `response.max_age` in C++ and JavaScript.
- `get` returns an `Answer` in Java and C++, and an array `[mark, body]` in JavaScript.
- Java: call the functions as `fetch.call(path, headers)` and `refresh.call(path, headers, done)`; `done` can be a lambda with `now` and `response`.
- For a failed refresh, `response` is `null` in Java and JavaScript, and `nullopt` in C++.
