Simulate a model split across `S` machines (**sheds**) in a line, and report the finish time and idle share.

A batch is cut into `m` parcels; parcel `j` holds `rows[j]` rows. Every parcel goes **forward** through sheds 0, 1, ..., S−1, and later its gradient comes **backward** through sheds S−1, ..., 1, 0.

- Shed `s` needs `setup[s] + rows[j] * fwd[s]` seconds for parcel `j` going forward, and `setup[s] + rows[j] * bwd[s]` seconds going backward.
- The belt between shed `s` and shed `s+1` takes `belt[s]` seconds in either direction. Any number of parcels may ride on it together.
- A shed works on one parcel at a time, in the order 0, 1, ..., m−1, both forward and backward. It starts a parcel as soon as the parcel has come and the shed is free.
- The last shed starts its first backward job only after **all** its forward jobs. All forward parcels wait at shed 0 at time 0.

The day ends when shed 0 finishes the last backward job, at time `T`. The idle share is the part of all shed time in which nothing was worked on:

$$\text{idle} = 1 - \frac{\text{sum of all working seconds}}{S \cdot T}$$

**Write `line_day(rows, setup, fwd, bwd, belt)`.** All five are 1-D integer arrays: `rows` has length `m`, the others length `S`. The last value of `belt` leads nowhere and is always 0. Return `T` and the idle share. Do not change the inputs.

The program around your function reads the cases and prints the results.
