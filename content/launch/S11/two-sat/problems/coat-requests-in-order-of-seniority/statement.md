There are `n` actors, each wearing a red or a blue coat. A **wish** is one integer: `+i` means actor `i` wears red, `-i` means blue. There are `m` rules, each a pair of wishes of which **at least one must come true**. Then `q` requests arrive, one wish each.

**Read the requests in order and grant one if some choice of coats still obeys all rules, all requests granted so far, and this one.** Otherwise refuse it for good.

Write the function `grantRequests(n, rules, requests)` (in Python and C: `grant_requests`). It returns a string of `q` characters, `1` for granted and `0` for refused, or `NO` if the rules cannot be obeyed even with no requests.
