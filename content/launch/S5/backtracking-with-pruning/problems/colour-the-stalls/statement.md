List every way to colour a row of stalls so that two neighbouring stalls never have the same colour.

- There are `n` stalls, numbered `0` to `n − 1` from the left.
- There are `c` colours, each one capital letter (like `R` or `Y`), given in a chosen order.
- Some stalls are **pre-coloured** and keep their colour. Free stalls are shown as `?`.

Stalls that are not neighbours may share a colour. Paint stall `0` first, then `1`, and so on. On a free stall, try the colours in the **given order**, not alphabetical.

For example, with colours `G R` and 3 free stalls the 2 colourings are:

1. `GRG`
2. `RGR`

With `?R?`, stall `0` cannot be `R`, so only `GRG` is left.

**Print every colouring in this order, one per line, as a string of `n` letters. Then print the number of colourings.** If none is possible, print only `0`.

Write a recursive function `paintFrom(pos, colours, pattern, cur, lines)` (in Python and C: `paint_from`; the starter shows the exact parameters). `cur` holds the colours of stalls `0` to `pos − 1`. Try every allowed colour on stall `pos`, in order, and **skip at once** a colour equal to that of stall `pos − 1`. Otherwise put it in `cur`, call for `pos + 1`, then remove it. When all stalls are painted, add `cur` to `lines`. Return how many colourings were listed.
