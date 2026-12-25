The city joins its flyovers into one raised network with `n` junctions and `m` one-way ramps. Every junction gets a deck at some height, a whole number of centimetres.

At some junctions the deck is already built, and its height `h[i]` cannot change. At the other junctions the engineers may choose any whole number as the height; it may also be below or above all the built ones.

Ramp `i` goes from junction `u` to junction `v`. Trucks on it burn fuel, and the cost for the city depends on the two decks:

- if the deck at `v` is higher than the deck at `u`, the ramp costs `up` rupees for every centimetre of the difference;
- if the deck at `v` is lower than the deck at `u`, the ramp costs `down` rupees for every centimetre of the difference;
- if both decks have the same height, the ramp costs nothing.

**Choose the free heights so that the total cost of all ramps is as small as possible, and print that total.**

At most `16` different heights appear among the built decks.

Write the function `cheapestDecks(n, height, ramps)` (in Python and C: `cheapest_decks`) that returns the smallest total.
