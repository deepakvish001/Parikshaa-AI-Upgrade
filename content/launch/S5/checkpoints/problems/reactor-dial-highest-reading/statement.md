A space station has `n` fuel rods. Rod `i` gives `power[i]` units of heat. The crew may switch on **any set** of the rods, including no rod at all.

The reactor's dial can only show the numbers `0` to `m − 1`. When the total heat reaches `m`, the dial starts again from 0. So the dial shows the remainder of the total heat divided by `m`.

**Find the largest number the crew can make the dial show.**

Write the function `bestReading(power, m)` (in Python and C: `best_reading`) that returns this number.
