A dye workshop has `n` vats and `k` pigments, numbered `1` to `k`. Each vat is written as a number: bit `j-1` of it is 1 if the vat contains pigment `j`. A vat may contain no pigment at all (plain water), and several vats may hold the same blend.

For a shaded saree the dyer picks a group of one or more vats and dips the cloth in each. The group is **well shaded** if for every pigment `j` from 1 to `k`:

- at least one picked vat **contains** pigment `j`, and
- at least one picked vat **does not contain** pigment `j`.

**Count the well shaded groups, modulo `1000000007`.** Two groups are different if they pick a different set of vats, even when the blends look the same.

Write the function `countPicks(k, vats)` (in Python and C: `count_picks`) that returns this count.
