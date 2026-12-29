**Find the smallest total fuel when every crew must sleep on an island that is not its home, and every island must receive exactly one crew.**

- `n` islands are joined by `n - 1` channels. You can sail from any island to any other in exactly one way, without repeating a channel.
- Each island is home to one crew.
- A crew sails along the only route to its island and burns as many litres of fuel as the total length of the channels on that route.
- Only the trip to the new island counts.

Write the function `minFuel(n, channels)` (in Python and C: `min_fuel`) that returns this total. Each channel is `u, v, w`.
