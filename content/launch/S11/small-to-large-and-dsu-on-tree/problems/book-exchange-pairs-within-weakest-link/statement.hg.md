Ek state me `n` libraries `n - 1` van routes se judi hain, isliye kisi bhi do ke beech theek ek path hai. Route `j`, `u` aur `v` ko jodta hai, aur uski van zyada se zyada `c` extra kitaabein le ja sakti hai.

Library `i` ke paas `books[i]` kitaabein hain. Do libraries apne beech ke path par dono loads bhej kar **collections swap** kar sakti hain. Aakhir me ek ke paas pehle se zyada kitaabein hoti hain, unke size ke fark jitni. Isliye swap tabhi hota hai jab `|books[a] - books[b]|` us path ke **sabse chhote `c` se zyada na ho**.

**Un alag libraries ke unordered pairs gino jo swap kar sakti hain.**

Function `exchangePairs(n, books, links)` likho (Python aur C me: `exchange_pairs`) jo ye count lautaye. `links` ki har entry `u, v, c` hai.
