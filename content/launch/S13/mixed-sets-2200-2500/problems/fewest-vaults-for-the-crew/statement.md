An old city under the sand has `K` closed vaults. Vault `j` holds `c_j` chests, and its door is locked with a riddle in its own script.

There are `n` explorers. Explorer `i` can read some of the scripts, given as a string of `K` characters: character `j` is `1` if he can read the script of vault `j`, else `0`. He can carry at most `h_i` chests, and he can take **at most one chest from the same vault**. He takes chests only from open vaults whose script he can read. Each chest goes to at most one explorer.

You choose which vaults to open. Then the explorers share the work so that together they carry out as many chests as possible.

**Find the smallest number of vaults you must open so that they can carry out at least `G` chests, and count in how many ways this number of vaults can be chosen.** Two ways differ if the sets of open vaults differ. If even all vaults are not enough, print `-1`.

Write the function `fewestVaults(n, K, G, c, h, reads)` (in Python and C: `fewest_vaults`) that returns the two numbers.
