This map covers all of S4. Read the left column as "the statement says", and the right column as the first tool to try. Many problems need 2 rows at once.

| The clue in the statement | The tool to try first |
|---|---|
| "the total from l to r", asked many times on a fixed array | prefix sums |
| "add c to every place from l to r", many times, then the final array | a difference array, then 1 prefix pass |
| the same on a grid: rectangle totals or rectangle updates | 2D prefix sums or a 2D difference array |
| "the best total of any stretch", values can be negative | Kadane |
| sorted data, "a pair with sum X", or 2 sorted lists | two pointers |
| "every k in a row", "each block of length k" | a fixed sliding window |
| "the longest or shortest stretch" with a rule, values not negative | a variable sliding window |
| "in place", "O(1) extra memory", values from 1 to n | in-place tricks: a write pointer, swaps, marking by index |
| a grid that is turned, or walked in rings or in a spiral | matrix patterns: 4 boundaries |
| "how many times", "the same values with the same counts" | a hash map of counts, or a count array for small values |
| "seen before?", "distinct", "remove the repeats" | a set |
| "a stretch with a total of exactly T", values may be negative | prefix sums + a hash map |
| "the same letters in another order", "a palindrome" | string patterns: 26 counts, a signature, 2 pointers from the ends |
| "neighbours after ordering", "closest", values from 0 to 10^5 | sort, or counting sort, then 1 scan |
| "between a and b", "at most x", many questions | sort once, then binary search |
| "the smallest x that works", "the largest x that still works" | binary search on the answer |
| "as many as possible", "the fewest", a choice that looks local | sort, then greedy; check it against a brute force |
| "xor", "and", "or", "on or off", or n ≤ 20 | bits; for n ≤ 20, a bitmask over all 2^n subsets |
| "divides", "gcd", "prime", "every a days" | number theory: gcd, a sieve, inclusion-exclusion |
| "print it mod 10^9 + 7", huge powers | modular arithmetic: reduce after every step, fast power |
| "print any valid answer", "build an array such that" | constructive: a pattern from small cases, then a checker |
| a hash map on values up to 10^9, with hacks or many tests | hashing pitfalls: a safe hash, or sort instead |
| "my answer is wrong and I cannot see why" | stress testing: a brute force and a random generator |

3 checks come after the map.

- **The size check.** The limits tell you the cost you can pay, at about 10^8 simple steps per second.

| The limit | The cost that fits |
|---|---|
| n ≤ 20 | O(2^n · n): try every subset |
| n ≤ 5000 | O(n^2): all pairs |
| n up to 2 · 10^5 | O(n) or O(n log n): 1 pass, a sort, a map or a binary search |
| n or a value up to 10^18 | O(log n) or a formula: binary search, fast power, gcd |

- **The negative check.** Can a value be negative? Then a sum window breaks, because a longer stretch can have a smaller total. Use Kadane, or prefix sums with a map.
- **The exact or range check.** An exact match ("exactly", "equal") is a hash map. A range or an order ("at most", "between", "the k-th") is a sort and a binary search. A hash map knows nothing about order.
