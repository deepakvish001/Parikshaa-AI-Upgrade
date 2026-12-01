2 tea stalls stand side by side at Howrah station. For n days, the owners write down how many cups each stall sold: `a[i]` for stall A and `b[i]` for stall B. **Count the stretches of days in which both stalls sold the same total number of cups.**

The first line has `n` (1 ≤ n ≤ 10^5). The second line has the n values of `a`, and the third the n values of `b`, each from 0 to 10^9. Print 1 number: the count of stretches. It can be bigger than 2147483647.

For `a = 5 3 4 6 2 3` and `b = 4 5 2 6 4 2`, the daily differences are `1 -2 2 0 -2 1`. The stretches with total difference 0 are days 1..6, 2..3, 2..4, 3..5 and 4..4. Print 5. For 4 days where both stalls sold 7 cups each day, every one of the 10 stretches counts. Print 10.

Turn each day into `d = a[i] - b[i]`. Equal totals means the stretch of d adds up to 0, so you look up today's prefix itself. Keep the prefix in a `long`: 10^5 days of 10^9 cups pass the `int` range. Use a `HashMap<Long, Integer>`, start it with the empty prefix, and look up before you add. The starter reads the input and prints `count`; fill in the loop.
