A single road climbs a hill. A place on it is named by its height in metres. Walking up takes `up` seconds for each metre and walking down takes `down` seconds for each metre.

Pemba the porter starts at height `start` with an empty basket. There are `k` loads. Load `i` waits at height `a[i]`, must be left at height `b[i]`, and weighs `w[i]` kg. The basket can hold at most `cap` kg at a time.

Pemba may carry several loads together and may pick them up and drop them in any order. A load, once picked up, stays in the basket until he drops it at its own `b[i]`. Picking up and dropping take no time, and walking past a place does not force him to do anything there.

**Find the smallest number of seconds in which all loads can be delivered.** He does not have to walk back.

Write the function `fastestTrip(cap, start, up, down, loads)` (in Python and C: `fastest_trip`) that returns this time.
