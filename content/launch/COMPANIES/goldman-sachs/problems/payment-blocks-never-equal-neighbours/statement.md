A bank sends `n` payments one after another. Each payment goes through one of `k` gateways. A **plan** is the list of the gateways used, in order.

Cut a plan into **blocks**: a block is a longest run of neighbouring payments that use the same gateway. The risk team accepts a plan only if both rules hold:

- every block has at least `lo` and at most `hi` payments;
- two blocks that touch never have the same number of payments.

**Count the accepted plans.** The count can be huge, so give it modulo `1000000007`.

Write the function `countPlans(n, k, lo, hi)` (in Python and C: `count_plans`) that returns this number.
