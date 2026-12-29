**For each of `q` missions `(s, p)`, find the largest amount of fuel a probe can have in the end.** Missions are independent.

- There are `n` planets and `m` two-way lanes. Planet `i` holds `f[i]` units of fuel.
- A lane between `u` and `v` has a **need** `d`.
- The probe starts on planet `s` with `p` units of its own fuel, and takes the fuel of `s` at once.
- It may fly a lane only if the fuel it has now is **at least** `d`. Flying uses no fuel.
- On first reaching a planet it takes that planet's fuel. Each planet gives its fuel only once.

Write `finalFuel(f, lanes, missions)` (in Python and C: `final_fuel`) that returns one number for each mission.
