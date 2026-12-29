**After every cable, print how many separate networks there are.**

- There are `n` towers. At first every tower is a network of its own.
- Cables are laid one by one. Each links two towers.
- Towers linked directly or through other towers form one **network**.
- A cable between two towers already in one network changes nothing.

Write `networkCounts(n, cables)` (in Python and C: `network_counts`) that returns one number for each cable.
