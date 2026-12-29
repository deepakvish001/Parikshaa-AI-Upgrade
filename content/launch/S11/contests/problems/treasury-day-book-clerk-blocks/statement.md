Day `i` has a number `a_i` (gold in is positive, out is negative). Split the `n` days, in order, among `k` clerks: each gets one block of one or more consecutive days.

There is a number `T`. A **bad stretch** is a run of one or more consecutive days whose numbers add up to exactly `T`. A clerk opens one inquiry for every bad stretch that lies **fully inside their own block**. A stretch crossing two blocks is seen by nobody.

**Choose the blocks so that the total number of inquiries is as small as possible, and find that number.**

Write the function `fewestInquiries(n, k, t, a)` (in Python and C: `fewest_inquiries`) that returns it.
