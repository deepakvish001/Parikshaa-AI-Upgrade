A row of `n` containers lies on a dock. Container `i` weighs `a_i`. The crane takes the row away in **lifts**. Each lift takes some neighbouring containers, and together the lifts cover every container exactly once. So a plan is a way to cut the row into consecutive groups.

The crane hooks the two ends of a group. A lift is **safe** if a heaviest container of the group is its first one or its last one. If several containers share the heaviest weight, it is enough that one of them is at an end.

**Count the plans in which every lift is safe.** Give the count modulo `1000000007`.

Write the function `countPlans(n, a)` (in Python and C: `count_plans`) that returns this count.
