Find the smallest number of new one-way streets that makes a single walk along **every street exactly once** possible.

- There are `n` junctions and `m` one-way streets.
- The walk follows each street in its direction. It may start at any junction, end at any junction, and pass through a junction many times. It cannot jump between junctions.
- New streets may go from any junction to any junction. Every new street must also be walked exactly once.
- Junctions with no street do not matter.

Write the function `newStreets(n, streets)` (in Python and C: `new_streets`). **Return that number.**
