**Find the total power used over all possible teams, modulo `1000000007`.**

- There are `n` ambulances on a straight road; ambulance `i` is at position `x[i]`. Several may stand at the same position.
- A **team** is any non-empty set of ambulances.
- Let `d` be the distance between the two team members that are farthest apart. Every member uses `d * d` units, so a team of `s` ambulances uses `s * d * d` units.
- Two teams are different if they contain different ambulances, even if the positions look the same.

Write the function `totalPower(n, x)` (in Python and C: `total_power`) that returns this total.
