**After every change, find the number of friendly roads.**

- There are `n` villages and `m` two-way roads. No two roads join the same pair of villages.
- Each village supports one of the parties `1` to `50`.
- A road is **friendly** if the villages at both of its ends support the same party.
- `q` changes happen one after another. A change `v p` means village `v` now supports party `p`. It may be the party it already supports.
- A change stays for all later changes.

Write the function `friendlyRoads(party, roads, changes)` (in Python and C: `friendly_roads`) that returns one number for every change.
