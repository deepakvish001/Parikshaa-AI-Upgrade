Add `step` to a float32 reading `k` times and report what is lost.

float32 numbers are like marks on a ruler with a **gap** between them. Next to 1 the gap is about 0.0000001, next to 20000000 it is 2. After every addition the result jumps to the nearest mark (on a tie the computer picks one by its own fixed rule). So a small step on a large reading can vanish. float32 uses 32 bits and holds about 7 digits; Python's usual **float64** uses 64 bits and about 16.

**Write `read_meter(start, step, k)`.** The meter stores `start` litres as a float32. Then `step` litres are added `k` times, **in float32, one after another**. `start` and `step` come as Python floats and `k` as an int.

**Return three numbers:**

1. `gap`: distance from the stored start to the next larger float32;
2. `reading`: what the meter shows after the `k` additions;
3. `missing`: the true total `start + k * step`, worked out in float64, minus `reading`. It is negative when the meter shows too much.

All true totals here are exact in float64. The surrounding program reads the cases and prints the results.
