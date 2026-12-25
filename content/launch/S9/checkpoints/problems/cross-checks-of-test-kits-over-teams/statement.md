A blood camp has `n` donors with the ids `1` to `n`. There is one special test kit for every **prime number** `p`, and a donor needs that kit if `p` divides the donor's id. Donor `1` needs no kit.

A **team** is any set of exactly `k` different donors. A team needs a kit if at least one of its donors needs it. Before testing, the lab does one **cross-check** for every ordered pair `(a, b)` of kits that the team needs. `a` and `b` may be the same kit. So a team that needs `c` kits gets `c · c` cross-checks.

**Add up the cross-checks of all possible teams** and give the sum modulo `10^9 + 7`.

Write the function `totalChecks(n, k)` (in Python and C: `total_checks`).
