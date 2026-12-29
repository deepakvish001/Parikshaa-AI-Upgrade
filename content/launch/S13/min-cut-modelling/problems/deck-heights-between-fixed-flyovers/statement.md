**Choose the free deck heights so that the total cost of all ramps is as small as possible, and print that total.** There are `n` junctions and `m` one-way ramps. Every junction has a deck at a whole number of centimetres.

Some decks are built: their height `h[i]` cannot change. Elsewhere choose any whole number, also below or above all built ones.

A ramp from `u` to `v` costs:

- `up` rupees per centimetre of difference if the deck at `v` is higher than at `u`;
- `down` rupees per centimetre of difference if it is lower;
- nothing if both are equal.

At most `16` different heights appear among the built decks.

Write `cheapestDecks(n, height, ramps)` (in Python and C: `cheapest_decks`) that returns the smallest total.
