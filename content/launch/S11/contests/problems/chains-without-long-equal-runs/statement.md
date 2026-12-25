Kalu the blacksmith makes chains. He can forge `d` kinds of links, of lengths `a[1], ..., a[d]` cm, all different. He has as many links of each kind as he wants.

A chain is a **sequence** of links joined end to end, read from the hook to the free end. Its length is the sum of the link lengths. Two chains are different if their sequences of lengths are different.

A chain is weak if **more than `c` links in a row have the same length**.

**Count the chains of length exactly `L` cm that are not weak, modulo `998244353`.**

Write the function `countChains(L, c, a)` (in Python and C: `count_chains`) that returns this count.
