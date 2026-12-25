## Problem

**Send each request to the best matching route that still has room in its time window.**

```text
Input                   Output
10 6                    ADDED
ADD /mess/menu food 1   ADDED
ADD /mess/* help 1      food
CALL 0 /mess/menu       help
CALL 1 /mess/menu       ERR limit
CALL 2 /mess/menu       food
CALL 10 /mess/menu
```

The first request goes to the exact route. The second finds it full and goes to `/mess/*`. At time 10 the old request has left the window.

## Understand The Problem

- `*` is one word, `**` is one or more words at the end.
- Priority is decided at the first word where two patterns differ.
- A full route is skipped, and only the route that accepts counts the request.

> **Note:** The order of search is the priority rule, so no sorting is needed.

## Coming Up With The Solution

### Example 1: a dead end under the exact word

Add `/a/b/c` and `/a/*/d`. A request for `/a/b/d` first goes into `b`, finds no `d` there, comes back and takes the `*` branch.

**Why this example?** It shows that the search must be able to go back.

### Brute force

Check every route for every request and sort the matches. With 10000 routes and 10000 requests that is 10^8 checks.

### Optimal

Keep a trie keyed by words, with a route slot for patterns that end at a node and a tail slot for `**`. Walk the path: try the exact word, then `*`, then the tail. A route is taken only after its queue drops old times and still has room; otherwise the walk goes on.

## Writing The Solution

Make one `Router`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:campus-gateway-quota-routes-run]]

The time complexity is O(q · 2^d) for paths of d words and the extra space is O(q · d).

Common mistake: returning `ERR limit` at the first full match, as a plain router would.

**Search in priority order, and let a full route answer no.**
