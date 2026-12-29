**Find the route from island `1` to island `n` with the fewest rides**, choosing among equal routes by the rule below. Print its islands from `1` to `n`.

- There are `n` islands and `m` two-way ferries.
- Many routes may need the fewest rides. Compare them **backwards**, from island `n`.
- All routes end with `n`. Keep the routes where the island just before `n` is smallest. Among those, compare the island before that one, and so on until island `1`.

If island `n` cannot be reached, the answer is `-1`.

Write `bookRoute(n, u, v)` (in Python and C: `book_route`). Ferry `i` joins `u[i]` and `v[i]`.
