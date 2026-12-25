A cycle factory paints frames in `m` colours. There are `c[i]` frames of colour `i`, and `N` frames in all. All frames must hang on one **closed loop** conveyor, one after another. The loop has `N` places, so the last place is next to the first.

A **twin** is a pair of neighbouring places that hold the same colour. There are `N` neighbouring pairs, counting the pair of the last and the first place.

**Hang the frames so that the loop has exactly `k` twins, or say that it cannot be done.** Print the colours in loop order, starting from any place. Any valid loop is accepted.

Write the function `hangFrames(c, k)` (in Python and C: `hang_frames`) that returns the colours, or an empty list when it cannot be done.
