There are `n` days. An offer on day `i` earns `gain[i]` rupees, and then the next offer must be on a day later than `i + rest[i]`. **Find the largest total gain from at most `k` offer days.** Choosing no day is allowed.

You may use a **waiver at most once**: for one pair of neighbouring offers (two chosen days with no chosen day between them), the later offer may be on any later day, even inside the refill time. Every other neighbouring pair must obey the rule.

Write the function `bestOffers(n, k, gain, rest)` (in Python and C: `best_offers`) that returns the total.
