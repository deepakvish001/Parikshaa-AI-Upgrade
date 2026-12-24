Sukhi's truck has a loyalty card. There are `n` cities and `m` two-way highways, each with one toll booth that charges `toll` rupees. The card counts the booths the truck passes during the trip. **Every k-th booth is free**: the `k`-th, the `2k`-th, the `3k`-th, and so on.

The truck may use a highway, in either direction, as many times as it likes, and each pass counts as one booth.

**Find the least money Sukhi pays to drive from city `1` to city `n`.** If there is no way, the answer is `-1`.

Write the function `cheapestWithCard(n, k, highways)` (in Python and C: `cheapest_with_card`), where each highway is `(u, v, toll)`.
