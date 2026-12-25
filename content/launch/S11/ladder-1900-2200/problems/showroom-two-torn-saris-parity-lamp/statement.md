A showroom has `n` saris on a rack, numbered `1` to `n`. **Exactly two** of them are torn. A checking machine takes a list of sari numbers and lights a lamp if the list holds **an odd number** of torn saris, that is, exactly one of the two.

You use it through `ask(list)`: it returns `1` if exactly one torn sari is in the list, and `0` otherwise. Every number in the list must be from `1` to `n` and appear once.

**Find the two torn saris** with at most `2·B − 1` calls, where `B` is the number of binary digits of `n − 1`. For example, `n = 8` allows 5 calls and `n = 100000` allows 33.

Write the function `findTorn(n)` (in Python and C: `find_torn`) that returns the two numbers, smaller first. In C, `ask(list, count)` also takes the length of the list, and you write the two numbers into the two pointers.
