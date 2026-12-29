Find the latest minute at which a vet can leave the clinic and still reach every farm by its deadline.

- The clinic is place `1` and the farms are `2, ..., n`. The tracks form a tree: farm `i` joins place `p_i` (nearer the clinic) by a track that takes `w_i` minutes either way.
- **Once she drives back from farm `i` to `p_i`, that track is taped shut** and she may not drive down it again.
- Examining a farm takes no time.
- She must **first arrive** at farm `i` at or before minute `d_i`. She need not return to the clinic.

Write the function `latestStart(n, p, w, d)` (in Python and C: `latest_start`). **Return the latest start minute, or `-1` if even minute `0` is too late.**
