A village water tank fills slowly. A volunteer reads the water level `m` times: at hour `h` the tank holds `y` litres. The readings are not perfect.

**Find the straight line `y = slope · h + start` that fits the readings best.** Best means the total of the squared differences between the readings and the line is as small as possible. Also give that total.

Write `best_line(hours, litres)`. Both are NumPy integer arrays of length `m`. Return three numbers `(slope, start, total)`. At least two different hours are present.
