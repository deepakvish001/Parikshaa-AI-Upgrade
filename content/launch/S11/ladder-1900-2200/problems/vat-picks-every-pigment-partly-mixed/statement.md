There are `n` vats and `k` pigments, numbered `1` to `k`; each vat is written as a number whose bit `j-1` is 1 if the vat contains pigment `j`. **Count the well shaded groups of vats, modulo `1000000007`.**

A group of one or more vats is **well shaded** if for every pigment `j` from 1 to `k`:

- at least one picked vat **contains** pigment `j`, and
- at least one picked vat **does not contain** pigment `j`.

A vat may contain no pigment at all (plain water), and several vats may hold the same blend. Two groups are different if they pick a different set of vats, even when the blends look the same.

Write the function `countPicks(k, vats)` (in Python and C: `count_picks`) that returns this count.
