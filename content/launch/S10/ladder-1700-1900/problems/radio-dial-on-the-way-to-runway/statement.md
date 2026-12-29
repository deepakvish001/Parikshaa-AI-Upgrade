Find the smallest total time, driving plus turning the radio dial, from junction `1` to junction `n`.

There are `m` two-way taxiways. Taxiway `i` joins `u` and `v`, takes `t` seconds, and is watched on radio channel `f`. You may drive on it only while the dial shows its channel.

At the start the dial shows `s`. Turning the dial **up** takes `up` seconds for every channel number passed, and turning it **down** takes `down` seconds for every channel number. It can be turned at any junction.

**Return the smallest total time.** If the plane cannot get to `n`, the answer is `-1`.

Write the function `fastestTaxi(n, s, up, down, edges)` (in Python and C: `fastest_taxi`), where each taxiway is `(u, v, t, f)`.
