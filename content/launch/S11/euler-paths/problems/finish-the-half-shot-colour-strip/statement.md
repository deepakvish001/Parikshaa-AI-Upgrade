A strip has frames of `k` colours, written as the digits `0` to `k−1`. A **take** is any `L` frames in a row.

The wanted strip has **every possible string of `L` colours as a take exactly once**. There are `k^L` such strings, so the strip has exactly `k^L + L − 1` frames.

The first frames are the string `shot`, and they cannot be changed.

**Find the lexicographically smallest finished strip that begins with `shot`.** Strips are compared digit by digit from the left. If no finished strip exists, the answer is `-1`; this also happens when `shot` already holds the same take twice.

Write the function `finishStrip(k, L, shot)` (in Python and C: `finish_strip`) that returns the strip, or `-1`, as a string.
