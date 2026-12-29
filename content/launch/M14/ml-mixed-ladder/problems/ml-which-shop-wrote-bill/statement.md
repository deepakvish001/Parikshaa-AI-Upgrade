Repair `whose_bills(old, new, alpha)`, which tells which shop wrote a torn bill from how often each symbol follows another. Long bills always go to the first shop, some short ones too for another reason. There is more than one fault.

**What it should do.** `old` has one list of old bills per shop, `new` the torn bills, `alpha` > 0. A bill is a word of small letters and `-`: `V = 27` symbols. Each bill has a start mark in front, which is not a symbol. For one shop, $N(a, b)$ counts how often $b$ came **right after** $a$ (with $a$ possibly the start mark); bills are counted one at a time, so the last symbol has nothing after it.

$$P(b \mid a) = \frac{N(a, b) + \alpha}{\sum_{b'} N(a, b') + \alpha V}$$

A bill's chance is the product over all its symbols, the first after the start mark included. The writer is the shop with the largest chance.

**For each torn bill return (shop number from 0, natural log of the chance at that shop).** Logs within `0.000000001` of the best: smallest shop number, with its logarithm.
