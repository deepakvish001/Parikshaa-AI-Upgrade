A dairy farm has `n` calves with ear tags `1` to `n`. They must be put into exactly `k` sheds. The sheds are identical and none may stay empty, so only **who is with whom** matters. A shed can hold any number of calves.

Calves with near tags come from the same stall and fight. So **two calves whose tag numbers differ by less than `d` must be in different sheds**.

**Count the ways to group the calves.** Two ways differ if some pair of calves shares a shed in one and not in the other. Print the count modulo `1000000007`; it is `0` if no grouping works.

Write the function `countSheds(n, k, d)` (in Python and C: `count_sheds`) that returns this count.
