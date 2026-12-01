Kiran walks every morning in Pune, and her phone logs her steps for n days. She wants to see real progress. **Count the pairs of days i < j where day j has exactly d more steps than day i.** The later day must be the one with more steps.

The first line has `n` and `d` (1 ≤ n ≤ 2·10^5, 0 ≤ d ≤ 10^9). The second line has `n` step counts, each from 0 to 10^9. Print 1 number: the count of pairs. It can be bigger than 2147483647, so keep it in a `long`.

For `d = 500` and the steps `7200 8000 7700 7700 8200 8200 7500`, day 1 pairs with days 3 and 4 (7200 to 7700), and each of days 3 and 4 pairs with each of days 5 and 6 (7700 to 8200). Print 6. For `d = 0` and `6000 9000 6000 6000 9000`, the 3 days with 6000 make 3 pairs and the 2 days with 9000 make 1. Print 4.

The brute force checks every pair: O(n²), too slow for 2·10^5 days. Use the complement instead. For today's count x, which earlier count is exactly d smaller? Look it up first, then add today to the map. Watch d = 0: a day must never pair with itself. The starter reads the input and prints `pairs`; fill in the loop.
