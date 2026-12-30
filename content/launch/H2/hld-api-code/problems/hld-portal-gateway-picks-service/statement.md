**Write a class `Gateway` for a state's citizen portal that decides which service gets a request, or refuses it clearly.**

The program makes one `Gateway(routes)`. `routes` is a list of `(prefix, methods, service)`, such as `("/land/records", ["GET", "PUT"], "patwari")`. Then it calls `answer(method, path)` for each request, and you return a string.

**Reading a path.** Drop everything from the first `?` on. The rest is a list of parts between the slashes: `/land/records` has the parts `land` and `records`. A `/` at the end changes nothing, in a request or in a prefix. `/` alone has 0 parts. Capital and small letters are different.

**Which route covers a path.** A prefix covers a path when all its parts are the first parts of the path, in the same order. Parts are compared whole: `/bill` covers `/bill` and `/bill/pay`, and not `/billing`. The prefix `/` covers every path.

**The answer.**

1. If no prefix covers the path, return `404`.
2. Otherwise only the covering prefix with the most parts counts. Several routes can have this same prefix; they all count together.
3. If one of these routes lists the method, return `to <service>`.
4. If none does, return `405` and then all methods these routes list, in alphabetical order, with spaces between: `405 GET PUT`. Do not fall back to a shorter prefix, even if that one lists the method.

Over all routes with the same prefix, a method is listed at most once.

**In Java, C++ and JavaScript.**

- Java: `routes` is a `List<Route>`, with `route.prefix()`, `route.methods()` (a `List<String>`) and `route.service()`.
- C++: `routes` is a `vector<Route>`, with `route.prefix`, `route.methods` (a `vector<string>`) and `route.service`.
- JavaScript: `routes` is an array of arrays `[prefix, methods, service]`, and `methods` is an array of strings.
