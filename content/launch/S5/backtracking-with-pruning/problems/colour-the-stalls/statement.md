It is the Diwali mela at Shivaji Nagar ground. There is one row of `n` stalls, numbered `0` to `n − 1` from the left. Every stall gets a canopy of one colour. Meena di runs the mela, and she has `c` colours of cloth. Each colour is one capital letter, for example `R` for red or `Y` for yellow.

Some stall owners have already bought their cloth. Their stall is **pre-coloured** and keeps that colour. The other stalls are free and are shown as `?`.

**The rule.** Two stalls next to each other must not have the same colour. Stalls that are not neighbours may share a colour.

**The order.** Meena di wrote the colours in her own order, and that order is used everywhere, not the alphabet. Paint stall `0` first, then stall `1`, and so on. On a free stall, try the colours in her order. On a pre-coloured stall, only its own colour is possible. Each time all `n` stalls are painted, that is one colouring.

For example, take the colours `G R` in that order, and 3 free stalls. The 2 colourings are:

1. `GRG`
2. `RGR`

Now make the middle stall pre-coloured: `?R?`. Then stall `0` cannot be `R`, so only `GRG` is left.

**Print every colouring in this order, one per line, as a string of `n` letters. Then print the number of colourings.** If no colouring is possible, print only `0`.

Write it as a recursive function `paintFrom(pos, colours, pattern, cur, lines)` (in Python and C: `paint_from`; the starter shows the exact parameters in your language). `cur` holds the colours of stalls `0` to `pos − 1`. The function tries every allowed colour on stall `pos`, in the given order. It **skips a colour at once** if it is the same as the colour of stall `pos − 1`. Otherwise it puts the colour in `cur`, calls itself for `pos + 1`, and then takes the colour off again. When all stalls are painted, it adds `cur` to `lines`. It returns how many colourings it listed.
