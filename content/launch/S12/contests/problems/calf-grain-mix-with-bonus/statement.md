A ranger camp is raising an elephant calf. The store sells `n` kinds of grain. Grain `i` has `x_i` units of protein in every kilogram and costs `y_i` rupees for a kilogram.

Every day the keeper prepares **exactly 1 kg** of mix. He may use any grains in any amounts, also fractions of a kilogram, as long as they add up to 1 kg. The protein of the mix and its price are then the weighted averages of the grains used.

Day `j` has three numbers `L`, `R` and `s`. The protein of the mix must be **from `L` to `R`**, both included. The forest department pays back `s` rupees for every unit of protein in the mix. A negative `s` is a fine that the camp pays.

**For each day, find the smallest possible cost: price of the mix minus `s` times its protein.** It can be negative. If no mix has its protein in the range, print `-1` for that day.

Write the function `cheapestMix(grains, days)` (in Python and C: `cheapest_mix`).
