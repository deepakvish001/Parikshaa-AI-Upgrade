After each new delivery time, report the average of the last `k`, rounded down.

The average uses the last `k` delivery times only, or all of them while there are fewer than `k`. It is rounded down to a whole number.

**Write the class `RecentAverage`:** the constructor takes `k`, and `add(t)` records a delivery that took `t` seconds and returns the average to show now.

The program reads the times one by one and prints each answer. In C, write `recent_new` and `recent_add`.
