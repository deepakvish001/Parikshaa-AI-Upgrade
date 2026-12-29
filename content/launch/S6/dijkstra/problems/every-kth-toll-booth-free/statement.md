**Find the least money paid to drive from city `1` to city `n`.** If there is no way, the answer is `-1`.

- There are `n` cities and `m` two-way highways, each with one toll booth that charges `toll` rupees.
- Booths passed during the trip are counted, and **every k-th booth is free**: the `k`-th, the `2k`-th, the `3k`-th, and so on.
- A highway may be used in either direction as many times as you like. Each pass counts as one booth.

Write `cheapestWithCard(n, k, highways)` (in Python and C: `cheapest_with_card`), where each highway is `(u, v, toll)`.
