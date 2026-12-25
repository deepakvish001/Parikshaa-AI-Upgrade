An underground network has `n` joints and `n - 1` cables. Each cable has a length `w` in metres and is either new (`old = 0`) or old (`old = 1`).

A high voltage test is run along the route between any two joints. The route must use **at most one old cable**, because two old cables in one test could burn out.

**Find the length of the longest route that may be tested.** A route from a joint to itself has length `0`.

Write the function `longestTest(n, u, v, w, old)` (in Python and C: `longest_test`) that returns this length in metres.
