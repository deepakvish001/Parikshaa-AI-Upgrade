The lost property desk of a railway station writes one slip per claim. A slip proves the owner in **one** of three ways:

- `P x`: a ticket number `x` (it can be as large as 10 digits)
- `T x`: a cloak room token number `x`
- `B c x`: a berth, coach letter `c` and seat `x`

**Write the type `Claim` as a tag plus a union, and five functions.** `Claim makeTicket(long long x)`, `Claim makeToken(int x)` and `Claim makeBerth(char c, int x)` build a slip. `void printClaim(const Claim *p)` prints `ticket x`, `token x` or `berth c-x` without a new line. `int sameClaim(const Claim *a, const Claim *b)` returns `1` only if both slips are of the **same kind** and hold the same value (for a berth, the same coach and the same seat).

The rest of the program is written for you. For every new slip it counts the earlier slips that are the same.
