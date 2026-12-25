A carpenter keeps `n` planks on a round drying rack, at places `1` to `n`. Place `n` is next to place `1`.

Each plank shows either its **polished** side (`0`) or its **rough** side (`1`). He has a lifting frame that grips **exactly `k` neighbouring places** and turns all `k` planks over. The frame placed at `i` takes places `i, i+1, ..., i+k−1`, going on from place `1` after place `n`.

**Make every plank show its polished side with as few turns of the frame as possible, or say that it cannot be done.** Report the places `i` where he must use the frame. Any best answer is accepted.

Write the function `frameTurns(s, k)` (in Python and C: `frame_turns`) that returns the list of places, or nothing (in Python `None`, in C `-1`) if it cannot be done. In C it writes the places into `at` and returns how many there are.
