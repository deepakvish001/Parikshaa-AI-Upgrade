A vet must visit every farm in a district after a report of foot disease. The clinic is place `1` and the farms are `2, ..., n`. The tracks form a tree: farm `i` is joined to place `p_i` (nearer the clinic) by a track that takes `w_i` minutes to drive, in either direction.

The vet starts at the clinic. To stop the disease from spreading, **once she drives back from farm `i` to `p_i`, that track is taped shut** and she may not drive down it again. Examining a farm takes no time.

Farm `i` has a deadline `d_i`: she must **first arrive** there at or before minute `d_i`. She does not need to return to the clinic at the end.

**Find the latest minute at which she can leave the clinic and still reach every farm in time.** If even leaving at minute `0` is too late, the answer is `-1`.

Write the function `latestStart(n, p, w, d)` (in Python and C: `latest_start`).
