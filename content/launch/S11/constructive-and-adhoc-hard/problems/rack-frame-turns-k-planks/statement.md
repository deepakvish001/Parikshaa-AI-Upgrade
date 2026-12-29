Make every plank on a round rack show `0` with as few turns of a frame as possible, or say that it cannot be done.

- There are `n` places `1` to `n` in a circle. Each plank shows `0` (polished) or `1` (rough).
- A frame placed at `i` turns over **exactly `k` neighbouring places** `i, i+1, ..., i+k−1`, going on from place `1` after place `n`.

Report the places `i` where the frame is used. Any best answer is accepted.

Write the function `frameTurns(s, k)` (in Python and C: `frame_turns`). **Return the list of places, or nothing (Python `None`, C `-1`) if it cannot be done.** In C write the places into `at` and return how many there are.
