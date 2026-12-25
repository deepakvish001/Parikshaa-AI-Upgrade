A row of `n` sacks lies in a godown, and sack `i` weighs `w[i]`. A porter may be asked to take any **stretch** (sacks that are next to each other) and arrange it so that the weights never go down from left to right.

He does this only by swapping two neighbouring sacks where the left one is strictly heavier. In each swap he lifts the lighter sack over, so **the swap costs effort equal to the weight of the lighter sack**.

**Count the stretches that he can arrange with total effort at most `e`.** Every stretch is judged on its own, starting from the original row.

Write the function `cheapStretches(n, e, w)` (in Python and C: `cheap_stretches`) that returns this count.
