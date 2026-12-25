The wall of a desert fort must be watched for a long night of `hours` hours, numbered `1` to `hours`. There are `m` sentries. Sentry `i` can watch only his own shift: all hours from `from[i]` to `to[i]`, both included. If he is chosen, he watches the whole shift and gets `pay[i]` coins.

The king has sent **exactly `k` night passes**, and all of them must be used. So exactly `k` different sentries must be chosen. Every hour must be watched by **at least one** chosen sentry. Several sentries may watch the same hour, and a chosen sentry may even be of no real use.

**Find the least total pay, or print `-1` if it can not be done.**

Write the function `leastPay(hours, k, shifts)` (in Python and C: `least_pay`) that returns this number.
