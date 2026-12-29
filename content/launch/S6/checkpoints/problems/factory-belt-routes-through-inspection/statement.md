**Find the number of safe routes from station `1` to station `n`, modulo `1000000007`.**

- A factory has `n` stations and `m` one-way belts. The belts never form a loop.
- Some stations are **inspection** stations.
- A route is **safe** if it passes at least one inspection station. Stations `1` and `n` count if they are inspection stations.
- Two routes are different if the lists of stations on them differ.

Write `inspectedRoutes(n, belts, check)` (in Python and C: `inspected_routes`). `check` is a string of `0` and `1`; character `i` (counting from 1) is `1` if station `i` inspects.
