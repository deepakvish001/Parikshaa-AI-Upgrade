**After how many cables does every network have a generator, for the first time?** Print `0` if this is true before any cable is laid, and `-1` if it is still false after all `m` cables.

- There are `n` towers, and `g` of them have their own generator.
- Cables are laid between towers in a fixed order.
- Towers linked directly or through others form a network. A tower with no cable is a network by itself.
- A network is fine if **at least one** of its towers has a generator.

Write `backupReady(n, generators, cables)` (in Python and C: `backup_ready`).
