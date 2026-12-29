There are `n` cans; can `i` holds `litres[i]` litres with `fat[i]` percent fat. You may pour any **whole number of litres** from each can into one tank. The tank's **fat percent** is the weighted average: the sum of `litres taken * fat` over the cans, divided by the total litres.

**Find the largest number of litres the tank can hold with a fat percent of at least `t`.** An empty tank means the answer 0.

Write the function `mostMilk(t, litres, fat)` (in Python and C: `most_milk`) that returns this number.
