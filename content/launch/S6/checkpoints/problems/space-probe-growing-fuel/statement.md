There are `n` planets and `m` two-way lanes. Planet `i` holds `f[i]` units of fuel. A lane between `u` and `v` has a **need** `d`.

A probe starts on planet `s` with `p` units of its own fuel. It takes the fuel of `s` at once. It may fly along a lane only if the fuel it has now is **at least** `d`. Flying uses no fuel. The first time the probe reaches a planet, it takes that planet's fuel; each planet gives its fuel only once.

**For each of `q` missions `(s, p)`, find the largest amount of fuel the probe can have in the end.** Missions are independent.

Write the function `finalFuel(f, lanes, missions)` (in Python and C: `final_fuel`) that returns one number for each mission.
