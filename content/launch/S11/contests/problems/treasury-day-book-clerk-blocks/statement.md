The royal treasury writes one number in its day-book every day. Day `i` has the number `a_i`: the grams of gold that came in (positive) or went out (negative).

The treasurer splits the `n` days, in order, among `k` clerks. Each clerk gets one block of one or more days next to each other.

The auditor has a suspicious number `T`. A **bad stretch** is a run of one or more days next to each other whose numbers add up to exactly `T`. A clerk must open one inquiry for every bad stretch that lies **fully inside his own block**. A stretch that crosses two blocks is seen by nobody.

**Choose the blocks so that the total number of inquiries is as small as possible, and find that number.**

Write the function `fewestInquiries(n, k, t, a)` (in Python and C: `fewest_inquiries`) that returns it.
