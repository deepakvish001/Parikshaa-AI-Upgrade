Count the routes from the top-left to the bottom-right square whose fish total divides by `k`, modulo `1000000007`.

- The chart has `r` rows and `c` columns.
- The trawler moves only one square **right** or **down** at a time.
- In every square it enters, including the first and last, it catches the number of fish written there.
- A route is **fair** if its total divides by `k` with nothing left over.

**Return the number of fair routes modulo `1000000007`.**

Write the function `fairRoutes(r, c, k, fish)` (in Python and C: `fair_routes`) that returns the count.
