A plane must taxi from junction `1` to the runway at junction `n`. There are `m` two-way taxiways. Taxiway `i` joins `u` and `v`, takes `t` seconds, and is watched by the control tower on radio channel `f`.

The pilot may drive on a taxiway only while the radio dial shows its channel. At the start the dial shows `s`. Turning the dial **up** takes `up` seconds for every channel number passed, and turning it **down** takes `down` seconds for every channel number. The dial can be turned at any junction.

**Find the smallest total time, driving plus turning, to reach junction `n`.** If the plane cannot get there, the answer is `-1`.

Write the function `fastestTaxi(n, s, up, down, edges)` (in Python and C: `fastest_taxi`), where each taxiway is `(u, v, t, f)`.
