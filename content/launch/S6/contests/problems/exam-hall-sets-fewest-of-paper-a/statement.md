There are `n` students in an exam hall, numbered `1` to `n`. Each gets one question paper, **set A** or **set B**.

The invigilator has `m` rules. Each rule names two students `u` and `v` and a number `w`:

- `w = 1`: `u` and `v` must get **different** sets;
- `w = 0`: `u` and `v` must get the **same** set.

Also, `k` students have **already received** a paper, and it cannot be changed.

**Give papers to all other students so that every rule holds and the number of set A papers is as small as possible.** Print that number (the papers already given count too). If the rules cannot all hold, print `-1`.

Write the function `fewestA(n, rules, given)` (in Python and C: `fewest_a`) that returns the number.
