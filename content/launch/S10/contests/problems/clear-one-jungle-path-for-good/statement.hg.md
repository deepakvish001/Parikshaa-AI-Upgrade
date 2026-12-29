Tree me theek ek raaste ki thickness `0` karo taaki saare camp pairs ki total need sabse kam ho.

- `n` camp `n - 1` two-way raaston se jude hain, to kisi bhi do camp ke beech theek ek route hai. Raasta `i` camps `u_i` aur `v_i` ko jodta hai aur uski **ghanai** (thickness) `w_i` hai.
- Pair `{x, y}` ki **need** `x` se `y` ke route ki sabse badi thickness hai.

**Aisa raasta chuno ki alag camps ke saare unordered pairs ki needs ka sum sabse chhota ho.** Wo sum aur raaste ka number batao. Agar kai raaston se same sum aata hai, to sabse chhota raasta number batao.

Function `bestClearing(n, paths)` likho (Python me: `best_clearing`; C raasta number pointer me likhta hai) jo sum aur raasta number lautaye.
