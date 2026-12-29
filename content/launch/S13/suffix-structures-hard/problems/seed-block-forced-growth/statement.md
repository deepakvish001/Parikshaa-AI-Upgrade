**For each seed, find the length of its final block, and how many different blocks (the seed included) grow into that same final block.** `s` is a string of `n` lowercase letters. A **block** is any pattern occurring in it as consecutive layers.

A block grows by two rules, repeated until neither works (order does not matter):

- if every place it occurs has a next layer, of the same type everywhere, add it at the end;
- if every place has a previous layer, of the same type everywhere, add it at the front.

Seed `(l, r)` is `s[l..r]`; there are `q` seeds.

Write `growSeeds(s, seeds)` (in Python and C: `grow_seeds`) that returns both numbers for each seed.
