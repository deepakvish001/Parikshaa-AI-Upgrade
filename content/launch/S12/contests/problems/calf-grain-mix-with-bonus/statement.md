**For each day, find the smallest possible cost of 1 kg of mix: its price minus `s` times its protein.** It can be negative. If no mix has its protein in the range, print `-1` for that day.

- There are `n` grains. Grain `i` has `x_i` units of protein in every kilogram and costs `y_i` rupees a kilogram.
- The mix is **exactly 1 kg**. Any grains may be used in any amounts, also fractions of a kilogram.
- The protein and price of the mix are the weighted averages of the grains used.
- Day `j` has three numbers `L`, `R` and `s`. The protein of the mix must be **from `L` to `R`**, both included.
- `s` rupees are paid back for every unit of protein in the mix. A negative `s` is a fine the camp pays.

Write the function `cheapestMix(grains, days)` (in Python and C: `cheapest_mix`).
