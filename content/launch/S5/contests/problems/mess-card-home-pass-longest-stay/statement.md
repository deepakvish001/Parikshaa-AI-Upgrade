Find the longest run of days you can pay for when up to `m` days in a row are free.

Food costs `c[i]` rupees on day `i`, for `n` days. You eat on one run of days from `l` to `r`, paying from a card with `B` rupees. One fest pass makes the food free on **up to `m` days in a row** inside your run. You choose the days, and use it only once.

A run is **possible** if the total price of its days that are not free is at most `B`.

**Return the number of days in the longest possible run and its first day.** If several longest runs are possible, take the earliest start.

Write the function `longestRun` with `c`, `m` and `B`.
