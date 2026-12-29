**For each day, print the sum of the profits from day 1 up to and including that day.**

Profits of day 1, day 2, and so on up to day `n`, in rupees, can be positive, **zero or negative**.

Store them in an array and write `runningTotals(a)`, which returns a new array `r` of size `n` where `r[i] = a[0] + a[1] + ... + a[i]`.

Day `d` is stored at index `d - 1`. A total can pass 2^31 - 1 (many days of 10^9 rupees), so use 64-bit numbers (`long long` in C++, `long` in Java). The program must stay fast for 10^5 days.
