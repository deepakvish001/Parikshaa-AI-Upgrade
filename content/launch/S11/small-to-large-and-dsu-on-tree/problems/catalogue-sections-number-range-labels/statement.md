A catalogue is a tree of `n` sections: section `1` is the root, and section `i > 1` sits inside section `parent[i]`. Each section has one book with accession number `num[i]`; different sections may have the same number. **For every section, find how many ranges its label needs.**

- The **collection** of a section is the set of numbers found in it and in all sections below it.
- Its label lists the collection as ranges of consecutive numbers. For example, `{4, 5, 6, 9, 11, 12}` is written `4-6, 9, 11-12`, which is `3` ranges.
- A number that appears many times is listed once.

Write the function `rangeCounts(n, parent, num)` (in Python and C: `range_counts`) that gives the answers for sections `1, 2, ..., n`.
