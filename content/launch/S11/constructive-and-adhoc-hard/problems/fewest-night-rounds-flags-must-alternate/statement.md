Cross every footbridge exactly once using as few rounds as possible, and print the rounds.

- `n` lighthouses are joined by `m` footbridges, each red `R` or white `W`. Two lighthouses may have several.
- A **round** is a walk that starts at any lighthouse and crosses footbridges one after another. **Two footbridges crossed one after the other must have different colours.**
- A round may end anywhere and may pass a lighthouse many times. Its first and last footbridge have no rule between them.
- **Every footbridge is crossed exactly once, over all rounds together.**

Any best set of rounds is accepted.

Write the function `nightRounds(n, bridges)` (in Python and C: `night_rounds`). **Return one list per round: the starting lighthouse, then the footbridge numbers in walking order (numbered from 1 as given).** In C fill `start`, `first` and `ids`: round `r` uses `ids[first[r]..first[r+1]-1]`; return the number of rounds.
