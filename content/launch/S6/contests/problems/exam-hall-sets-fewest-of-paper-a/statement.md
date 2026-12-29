**Give each student without a paper a set, so that every rule holds and the number of set A papers is as small as possible. Print that number.** Papers already given count too.

- There are `n` students, numbered `1` to `n`. Each gets **set A** or **set B**.
- There are `m` rules, each naming two students `u` and `v` and a number `w`:
  - `w = 1`: they must get **different** sets;
  - `w = 0`: they must get the **same** set.
- `k` students have **already received** a paper, which cannot be changed.

If the rules cannot all hold, print `-1`.

Write `fewestA(n, rules, given)` (in Python and C: `fewest_a`) that returns the number.
