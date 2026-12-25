## Problem

**Find the least time from island 1 to every other island when two rides in a row may not be of one company.**

```text
Input      Output
4 4        4 9 11
1 2 1 4
2 3 2 5
1 3 1 20
3 4 1 2
```

From island 1, company 1 reaches island 2 at minute 4. Company 2 goes on to island 3 at minute 9. Then company 1 is allowed again and reaches island 4 at 11.

## Understand The Problem

- A route works in both directions.
- Only neighbouring rides are compared.
- Islands and routes may repeat.

> **Note:** Because of the rule, the fastest way to an island may be useless for going further, while a slower one is not.

## Coming Up With The Solution

### Example 1: a slower arrival that pays off

Company 1 reaches island 2 at minute 1. Company 2 reaches it at minute 2 by way of island 3. A company 1 route leads to island 4 and takes 1 minute. The first arrival cannot take it, the second can, so island 4 takes 3 minutes.

**Why this example?** It shows that one best time for each island is not enough information.

### Brute force

Keep a time for every route and direction as the last ride, and relax all pairs again and again. It is quadratic in the routes.

### Optimal

Take two arrivals at one island with different companies, the earliest ones. Any next route has one company, so at least one of the two is allowed to take it, and it is no later than any third arrival that is allowed. So each island needs to be expanded at most twice. Run Dijkstra on (time, island, company). Skip an arrival when the island already has two, or when its company equals the first one. Island 1 needs only its start, which allows every company.

## Writing The Solution

Read the input, call `quickest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:never-the-same-ferry-company-t-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: keeping the two best times even if they share a company. The second one then adds nothing.

**When a rule looks only at the last step, keep the best two answers with different last steps.**
