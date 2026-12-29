Ek row me `n` stalls hain, 0 se `n - 1` numbered; stall `i` par `a[i]` visitors expected hain. Stalls ka aisa set chuno jisme **koi do padosi** (`i` aur `i + 1`) na hon aur total **kam se kam `S`** ho.

**Aise sets gino.** Khaali set ka total 0 hai aur wo sirf `S = 0` par ginta hai.

Recursive function `countWays(i, need)` likho (Python aur C me: `count_ways`): stalls `0..i-1` tay ho chuke hain aur `need` abhi kitna kam hai. Stall `i` par ya to skip karke `i + 1` jao, ya lekar `i + 2` par koodo.

**Prune:** `need`, `i` se aage ke **saare** stalls ke footfall se zyada ho to turant 0 lautaao. Suffix sums ki table ye ek step me deti hai.
