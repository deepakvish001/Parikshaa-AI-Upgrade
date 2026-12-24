A region has `n` telecom towers, and `g` of them have their own diesel generator. Cables will be laid between towers in a fixed order. Towers linked directly or through others share power, so a network survives a power cut if **at least one** of its towers has a generator. A tower with no cable is a network by itself.

**After how many cables does every network have a generator, for the first time?** Print `0` if this is true before any cable is laid, and `-1` if it is still false after all `m` cables.

Write the function `backupReady(n, generators, cables)` (in Python and C: `backup_ready`).
