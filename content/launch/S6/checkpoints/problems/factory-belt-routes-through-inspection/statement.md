A factory has `n` stations and `m` one-way belts. A part enters at station `1` and leaves at station `n`. The belts never form a loop.

Some stations are **inspection** stations. A route from `1` to `n` is **safe** if it passes at least one inspection station; station `1` and station `n` count if they are inspection stations. Two routes are different if the lists of stations on them differ.

**Find the number of safe routes, modulo `1000000007`.**

Write the function `inspectedRoutes(n, belts, check)` (in Python and C: `inspected_routes`). `check` is a string of `0` and `1`; character `i` (counting from 1) is `1` if station `i` inspects.
