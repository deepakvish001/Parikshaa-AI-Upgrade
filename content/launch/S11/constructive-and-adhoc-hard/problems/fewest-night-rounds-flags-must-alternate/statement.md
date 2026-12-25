`n` lighthouses stand on rocks in the sea, joined by `m` footbridges. Each footbridge is painted red `R` or white `W`. Two lighthouses may be joined by several footbridges.

At night the keepers must check the footbridges in **rounds**. A round is a walk that starts at any lighthouse and crosses footbridges one after another. **Two footbridges crossed one after the other must have different colours.** A round may end anywhere, and it may pass a lighthouse many times. Its first and last footbridge have no rule between them.

**Every footbridge must be crossed exactly once, over all rounds together. Use as few rounds as possible and print them.** Any best set of rounds is accepted.

Write the function `nightRounds(n, bridges)` (in Python and C: `night_rounds`) that returns one list per round: the starting lighthouse, then the numbers of the footbridges in walking order (numbered from 1 as given). In C fill `start`, `first` and `ids`: round `r` uses `ids[first[r]..first[r+1]-1]`; return the number of rounds.
