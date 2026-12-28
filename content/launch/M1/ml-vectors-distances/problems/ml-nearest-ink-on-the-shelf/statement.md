A photo printing shop has a shelf of ready inks. A scanner measures every ink, and every dot of a photo, with the same `d` channels, each a whole number from 0 to 255. Each dot is printed with the ink whose numbers are closest to its own.

The distance between a dot $q$ and an ink $x$ is the straight one, where $j$ runs over the channels:

$$\text{dist}(q, x) = \sqrt{\sum_{j} (q_j - x_j)^2}$$

**Write `closest_ink(inks, dots)`.** `inks` has shape `(k, d)` and `dots` has shape `(q, d)`. Both are arrays of type `uint8`, as scanners give them. Return two 1-D arrays of length `q`: for every dot the row number of its closest ink (counted from 0) and the distance to it. If several inks are equally close, take the **smallest** row number. Do not change the inputs.

The program around your function reads the cases and prints the results. If you changed an input, it also prints the line `the inputs were changed`, and the answer is wrong.

A loop over every dot, every ink and every channel in plain Python is too slow for the large tests. An array of all differences as floats, `q` by `k` by `d`, can need more than 1 GB, and the judge gives 512 MB.
