`n` saris are numbered `1` to `n`, and **exactly two** of them are torn. **Find the two torn saris.**

- You use `ask(list)`: it returns `1` if the list holds **an odd number** of torn saris, that is, exactly one of the two, and `0` otherwise.
- Every number in the list must be from `1` to `n` and appear once.
- You may make at most `2·B − 1` calls, where `B` is the number of binary digits of `n − 1`. For example, `n = 8` allows 5 calls and `n = 100000` allows 33.

Write the function `findTorn(n)` (in Python and C: `find_torn`) that returns the two numbers, smaller first. In C, `ask(list, count)` also takes the length of the list, and you write the two numbers into the two pointers.
