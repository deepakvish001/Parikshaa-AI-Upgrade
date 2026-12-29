Find the longest route in a tree that uses at most one old cable.

- There are `n` joints and `n - 1` cables.
- Each cable has a length `w` in metres and is new (`old = 0`) or old (`old = 1`).
- A route between any two joints may use **at most one old cable**.
- A route from a joint to itself has length `0`.

**Return the length of the longest allowed route in metres.**

Write the function `longestTest(n, u, v, w, old)` (in Python and C: `longest_test`) that returns this length.
