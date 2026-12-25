A village dairy has `n` cans of milk. Can `i` holds `litres[i]` litres with `fat[i]` percent fat. You may pour any **whole number of litres** from each can into one big tank.

The **fat percent of the tank** is the weighted average: the sum of `litres taken * fat` over the cans, divided by the total litres in the tank.

The buyer accepts the tank only if its fat percent is **at least** `t`.

**Find the largest number of litres the tank can hold and still be accepted.** An empty tank means the answer 0.

Write the function `mostMilk(t, litres, fat)` (in Python and C: `most_milk`) that returns this number.
