A drama troupe has `n` actors. Each actor will wear either a red coat or a blue coat. The costume master has `m` rules. A **wish** is one integer: `+i` means "actor `i` wears red", `-i` means "actor `i` wears blue". Every rule is a pair of wishes, and **at least one of the two must come true**.

Then the actors send `q` requests, one wish each, in order of seniority. The master reads them one by one. **He grants a request if some choice of coats still obeys all rules, all requests granted so far, and this one.** Otherwise he refuses it for good.

Write the function `grantRequests(n, rules, requests)` (in Python and C: `grant_requests`). It returns a string of `q` characters, `1` for granted and `0` for refused, or `NO` if the rules cannot be obeyed even with no requests.
