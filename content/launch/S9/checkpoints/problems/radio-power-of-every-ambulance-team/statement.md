There are `n` ambulances parked along one straight road; ambulance `i` is at position `x[i]`. Several ambulances may stand at the same position.

For a drill, any non-empty set of ambulances can be picked as a **team**. Let `d` be the distance between the two team members that are farthest apart. Every member of the team needs a radio that uses `d * d` units of power, so a team of `s` ambulances uses `s * d * d` units.

**Find the total power used over all possible teams**, modulo `1000000007`.

Two teams are different if they contain different ambulances, even if the positions look the same. Write the function `totalPower(n, x)` (in Python and C: `total_power`) that returns this total.
