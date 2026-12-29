`n` libraries `n - 1` van routes se ek tree banati hain; route `j` `u` aur `v` ko jodta hai aur uski van zyada se zyada `c` extra kitaabein le ja sakti hai. Library `i` ke paas `books[i]` kitaabein hain. **Un alag libraries ke unordered pairs gino jo swap kar sakti hain.**

Do libraries collections swap tabhi kar sakti hain jab `|books[a] - books[b]|` unke beech ke path ke **sabse chhote `c` se zyada na ho**.

Function `exchangePairs(n, books, links)` likho (Python aur C me: `exchange_pairs`) jo ye count lautaye. `links` ki har entry `u, v, c` hai.
