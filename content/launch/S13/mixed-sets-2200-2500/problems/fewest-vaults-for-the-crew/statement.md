**Find the smallest number of vaults to open so that at least `G` chests can be carried out, and the number of ways to choose that many.** There are `K` vaults; vault `j` holds `c_j` chests.

There are `n` explorers. Explorer `i` has a string of `K` characters: character `j` is `1` if they can read the script of vault `j`, else `0`. They carry at most `h_i` chests and **at most one chest from the same vault**, only from open vaults they can read. Each chest goes to at most one explorer. The explorers share the work to carry out as many as possible.

Two ways differ if the sets of open vaults differ. If even all vaults are not enough, print `-1`.

Write `fewestVaults(n, K, G, c, h, reads)` (in Python and C: `fewest_vaults`) that returns the two numbers.
