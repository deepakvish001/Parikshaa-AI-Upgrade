A postal region has `n` offices joined as a tree. Office `1` is the head office. Every other office `i` has one road to office `up[i]`, where `up[i] < i`.

Some offices are **busy**. Some offices **already** have a sorting machine. Every busy office needs a machine at most `r` roads away (a machine in the office itself is 0 roads away). New machines can be put in any office, busy or not.

**Find the smallest number of new machines needed.**

Write the function `newMachines(n, r, up, busy, has)` (in Python and C: `new_machines`). `busy` and `has` are strings of `0` and `1`; character `i` (counting from 1) is about office `i`.
