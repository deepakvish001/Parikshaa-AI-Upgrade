**Count the ways to put calves with ear tags `1` to `n` into exactly `k` sheds**, so that **two calves whose tag numbers differ by less than `d` are in different sheds**. Print the count modulo `1000000007`; it is `0` if no grouping works.

- The sheds are identical and none may stay empty, so only **who is with whom** matters.
- A shed can hold any number of calves.
- Two ways differ if some pair of calves shares a shed in one and not in the other.

Write the function `countSheds(n, k, d)` (in Python and C: `count_sheds`) that returns this count.
