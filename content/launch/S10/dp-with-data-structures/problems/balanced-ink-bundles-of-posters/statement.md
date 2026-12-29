Count the ways to cut a string of `C` and `B` into balanced bundles.

- The string `s` is a row of posters: each is colour (`C`) or black (`B`).
- A bundle is a group of neighbouring posters, and every poster is in exactly one bundle.
- A bundle is **balanced** if its numbers of `C` and `B` differ by at most `D`.

**Count the ways to cut so that every bundle is balanced.** Two ways differ if some cut is in a different place. Print the count modulo `1000000007`.

Write the function `countBundles(s, D)` (in Python and C: `count_bundles`) that returns it.
