`n` payments go one after another, each through one of `k` gateways. A **plan** is the list of gateways used, in order. **Count the accepted plans, modulo `1000000007`.**

A **block** is a longest run of neighbouring payments that use the same gateway. A plan is accepted only if:

- every block has at least `lo` and at most `hi` payments;
- two blocks that touch never have the same number of payments.

Write the function `countPlans(n, k, lo, hi)` (in Python and C: `count_plans`) that returns this number.
