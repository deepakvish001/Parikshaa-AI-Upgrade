Count the different sensible theories that can be made from a camera log of `n` place codes.

- To make a theory, keep at least one entry of the log, drop the rest, and read the kept codes in their order.
- A theory is **sensible** if no two neighbouring codes in it are equal.
- Two theories are the same if they read the same list of codes, even if they keep different entries.

Write the function `countTheories(n, log)` (in Python and C: `count_theories`). **Return the number of different sensible theories modulo `1000000007`.**
