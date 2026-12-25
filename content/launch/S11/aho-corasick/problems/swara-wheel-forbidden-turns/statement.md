A music teacher writes `n` swaras around the rim of a wheel, each one of `S R G M P D N`. A student turns the wheel and sings the swaras **round and round for ever**.

The teacher has a list of **forbidden phrases**. A wheel is *good* if no forbidden phrase is ever sung, however long the student goes on. So a phrase may start near the end of the rim and continue at the beginning, and a phrase longer than `n` may go round the wheel several times.

The wheel has no marked starting point: **two wheels are the same if one can be turned into the other**. Turning is allowed, flipping over is not.

**Count the different good wheels, modulo `1000000007`.**

Write the function `countWheels(n, phrases)` (in Python and C: `count_wheels`) that returns this count.
