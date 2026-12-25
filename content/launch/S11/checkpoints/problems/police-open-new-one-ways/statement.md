An old market has `n` junctions and `m` one-way streets. A clue may be lying on any street, so Inspector Arjun wants a single walk that goes along **every street exactly once**, in its allowed direction. The walk may start at any junction, end at any junction, and pass through a junction many times. He cannot jump from one junction to another.

That may be impossible today. The police can open new one-way streets, each from any junction to any junction. Every new street must also be walked exactly once.

**Find the smallest number of new streets that makes such a walk possible.** Junctions with no street do not matter at all.

Write the function `newStreets(n, streets)` (in Python and C: `new_streets`).
