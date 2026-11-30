Contest and interview code does the same small jobs again and again: find a value in a sorted list, count how often it appears, add up numbers, try every order of a few items, throw away duplicates.

By hand each job takes 5 to 15 lines, and each one is a fresh chance for an off-by-one bug. C++ ships these jobs as ready functions in `<algorithm>` and `<numeric>`. Java ships many of them in `Arrays` and `Collections`, and leaves a few for you to write.

You will meet them everywhere: `lower_bound` in "how many values are at most x" queries, `partial_sum` in prefix sums, `sort` plus `unique` in coordinate compression, `next_permutation` in brute force over small n. For each function you will learn what it returns, what it costs, and where the 2 languages differ.
