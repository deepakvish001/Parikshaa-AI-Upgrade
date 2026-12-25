A trawler crosses a sea chart of `r` rows and `c` columns. It starts in the top-left square and must reach the bottom-right square, moving only one square **right** or **down** at a time. In every square it enters, including the first and last, it catches the number of fish written there.

The `k` sailors share the catch at the end. A route is **fair** if the total number of fish on it divides by `k` with no fish left over.

**Count the fair routes, modulo `1000000007`.**

Write the function `fairRoutes(r, c, k, fish)` (in Python and C: `fair_routes`) that returns the count.
