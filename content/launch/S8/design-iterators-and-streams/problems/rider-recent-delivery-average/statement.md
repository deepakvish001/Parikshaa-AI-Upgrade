A food delivery app shows how fast a rider has been lately. After each order it looks at the last `k` delivery times only (or at all of them, while there are fewer than `k`) and shows their average, rounded down to a whole number.

**Write the class `RecentAverage`:** the constructor takes `k`, and `add(t)` records a delivery that took `t` seconds and returns the average to show now. The program reads the times one by one and prints each answer. In C, write `recent_new` and `recent_add`.
