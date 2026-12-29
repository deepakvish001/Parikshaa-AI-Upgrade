Find the least time to deliver all loads on a single hill road.

- A place is its height in metres. Going up costs `up` seconds per metre, going down `down` seconds per metre.
- The porter starts at height `start` with an empty basket.
- There are `k` loads. Load `i` waits at `a[i]`, must be left at `b[i]`, and weighs `w[i]` kg.
- The basket holds at most `cap` kg at a time.
- Several loads may be carried together and picked or dropped in any order. A load stays in the basket until dropped at its own `b[i]`. Picking and dropping take no time, and passing a place forces nothing.

**Find the smallest number of seconds to deliver all loads.** Walking back is not needed.

Write the function `fastestTrip(cap, start, up, down, loads)` (in Python and C: `fastest_trip`) that returns this time.
