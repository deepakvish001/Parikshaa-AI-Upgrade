The mess has posted the price of food for each of the next `n` days: `c[i]` rupees on day `i`.

You will eat there on one run of days in a row, from some day `l` to some day `r`, and pay from your card, which holds `B` rupees.

You also have one fest pass. It makes the food free on **up to `m` days in a row** inside your run. You choose which days. It can be used only once.

A run is **possible** if the total price of its days that are not free is at most `B`.

**Find the number of days in the longest possible run, and its first day.** If several longest runs are possible, take the one that starts earliest.

Write the function `longestRun`. It gets `c`, `m` and `B` and returns the length and the first day.
