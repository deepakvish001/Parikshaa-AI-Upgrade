A ground station has one dish. Today it must record `n` satellite passes. Pass `i` needs `d_i` minutes of the dish in one piece, and every satellite shows up twice.

For pass `i` you must pick exactly one of its two windows:

- start at minute `a_i`, with noise level `p_i`, or
- start at minute `b_i`, with noise level `q_i`.

A window that starts at minute `x` uses the minutes `x, x+1, ..., x+d_i-1`. The dish records one satellite at a time, so **no two chosen windows may share a minute**.

**Find the smallest possible value of the largest noise level among the chosen windows.** If no choice works, the answer is `-1`.

Write the function `minNoise(n, passes)` (in Python and C: `min_noise`) that returns this value.
