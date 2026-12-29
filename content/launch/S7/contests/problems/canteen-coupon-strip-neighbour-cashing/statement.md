Tear paying pairs out of a string of coupons to collect the largest total amount.

- The strip is a string `s` of `n` small letters.
- There is a list of `m` paying pairs: two letters **in order** and an amount.
- If two coupons **next to each other right now** form a listed pair, you may tear both out and take that amount.
- The coupons on either side then become neighbours.
- You may repeat this and stop at any time. Coupons left behind are worth nothing.

**Return the largest total you can collect.**

Write the function `mostRupees(s, pairs)` (in Python and C: `most_rupees`) that returns it.
