After rain, Gopal's farm is a grid of `n` rows and `m` columns of patches. A patch is dry `.` or muddy `#`. Gopal stands on the top-left patch and wants to reach the bottom-right one. In **one hop** he moves `1` to `jump` patches straight **right** or straight **down**. He may hop **over** muddy patches, but he must **land** on a dry one.

**Count the different ways to make the trip.** Two ways are different if the sequences of patches he lands on differ. Give the count modulo `1000000007`. If the first or the last patch is muddy, or no way exists, the count is `0`.

Write the function `countRoutes(farm, jump)` (in Python and C: `count_routes`) that returns the count.
