A laboratory has the layer sequence of a perfect crystal: a string `s` of `n` lowercase letters. A **block** is any pattern that occurs in `s` as consecutive layers.

In the growth bath a block grows by itself, using two rules:

- if every place where the block occurs in `s` has a layer right after it, and that layer has the same type at all these places, the block gains this layer at its end;
- if every place where the block occurs in `s` has a layer right before it, and that layer has the same type at all these places, the block gains this layer at its front.

The rules are used again and again, until neither works. The order does not change the final block.

You get `q` seeds. Seed `(l, r)` is the block `s[l..r]`. **For each seed, find the length of its final block, and how many different blocks (the seed itself included) grow into that same final block.**

Write the function `growSeeds(s, seeds)` (in Python and C: `grow_seeds`) that returns both numbers for each seed.
