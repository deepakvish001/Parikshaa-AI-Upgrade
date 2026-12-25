`n` islands are joined by `n - 1` sea channels. You can sail from any island to any other in exactly one way, without repeating a channel. Each island is home to one boat crew.

Tonight is the exchange festival. **Every crew must sleep on an island that is not its home, and every island must receive exactly one crew.** A crew sails along the only route to its island and burns as many litres of fuel as the total length of the channels on that route.

**Find the smallest total fuel that all crews together can burn.** Only the trip to the new island counts.

Write the function `minFuel(n, channels)` (in Python and C: `min_fuel`) that returns this total. Each channel is `u, v, w`.
