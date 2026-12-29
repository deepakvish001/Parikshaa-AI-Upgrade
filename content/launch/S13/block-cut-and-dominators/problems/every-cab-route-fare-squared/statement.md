**Find the sum of the fares of all routes in the city, modulo `998244353`.**

- There are `n` crossings and `m` two-way roads. You can drive from any crossing to any other.
- **Every road lies on at most one ring.** A ring is a round trip that uses no road twice and visits no crossing twice, except that it ends where it began.
- A route goes from one crossing to a different one and never visits a crossing twice.
- The fare of a route is the **square** of its total length.
- A route and the same route driven backwards are one route.
- Two crossings can have many routes between them, and each of them counts.

Write the function `totalFare(n, roads)` (in Python and C: `total_fare`) that returns this sum.
