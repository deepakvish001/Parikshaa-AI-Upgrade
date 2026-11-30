The hostel mess has `n` dishes, numbered 1 to `n`. A **thali** is any non-empty set of dishes. Pandey ji, the mess manager, has written every possible thali in a big menu book, one per line, as an increasing list of dish numbers.

The lines are in **dictionary order**: compare two lists number by number from the left; at the first place where they differ, the smaller number comes first; if one list ends first (it is the start of the other), it comes first. For `n = 3` the book is:

```text
line 1: 1
line 2: 1 2
line 3: 1 2 3
line 4: 1 3
line 5: 2
line 6: 2 3
line 7: 3
```

The book has `2^n - 1` lines. You get `t` questions. **For each `n` and `k`, print the thali on line `k`.**

Write a recursive function `kthList(lo, n, k, out)` (in Python and C: `kth_list`) that finds the `k`-th list among the lists made of the numbers `lo..n`, without writing the book:

- the lists that start with `j` are `[j]` alone, then `j` followed by any list made of `j+1..n`, so there are `2^(n - j)` of them, one after another;
- skip whole blocks of lists until `k` falls inside the block of some `j`;
- inside that block, `[j]` alone comes first; otherwise the answer is `j` and then list `k - 1` among the lists of `j+1..n`.

`k` can be as big as `2^60 - 1`. Use 64-bit integers for `k` and for the block sizes (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript), and shift a 64-bit one: `1LL << (n - j)`.
