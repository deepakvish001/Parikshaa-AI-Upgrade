**Choose exactly `k` sentries so that every hour from `1` to `hours` is watched, with the least total pay, or print `-1`.** There are `m` sentries. Sentry `i` can only watch all hours from `from[i]` to `to[i]`, both included, and is paid `pay[i]` coins if chosen.

- Exactly `k` different sentries must be chosen.
- Every hour must be watched by **at least one** chosen sentry.
- Several may watch the same hour, and a chosen sentry may even be of no real use.

Write `leastPay(hours, k, shifts)` (in Python and C: `least_pay`) that returns this number.
