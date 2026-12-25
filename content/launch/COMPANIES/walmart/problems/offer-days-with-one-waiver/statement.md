A supermarket plans its big offer days for the next `n` days. An offer on day `i` earns `gain[i]` rupees. After it, the store needs `rest[i]` days to refill, so the next offer should come on a day later than `i + rest[i]`.

The manager can give a **waiver at most once**: for one pair of neighbouring offers (two chosen days with no chosen day between them), the later offer may be on any later day, even inside the refill time. Every other neighbouring pair must obey the rule.

You may choose **at most `k`** offer days.

**Find the largest total gain.** Choosing no day is allowed.

Write the function `bestOffers(n, k, gain, rest)` (in Python and C: `best_offers`) that returns the total.
