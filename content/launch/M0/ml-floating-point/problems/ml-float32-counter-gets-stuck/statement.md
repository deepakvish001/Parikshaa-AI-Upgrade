The school's water meter keeps its reading as a **float32**, a number stored in 32 bits. It holds about 7 digits. Python's usual float is a **float64**: 64 bits, about 16 digits.

So float32 numbers are like marks on a ruler, with a **gap** between one mark and the next. The gap grows with the number: next to 1 it is about 0.0000001, but next to 20000000 it is 2. After every addition the result jumps to the nearest mark (if two are equally near, the computer has a fixed rule and picks one for you). A small step on a large reading can vanish completely.

**Write `read_meter(start, step, k)`.** The meter first stores `start` litres as a float32. Then `k` glasses are filled, and for each one `step` litres are added **in float32, one after another**. Return three numbers:

1. `gap`: the distance from the stored start to the next larger float32;
2. `reading`: what the meter shows after the `k` additions;
3. `missing`: the true total `start + k * step`, worked out in float64, minus `reading`. It is negative when the meter shows too much.

`start` and `step` come as Python floats and `k` as an int. All the true totals here are exact in float64. The program around your function reads the cases and prints the results.
