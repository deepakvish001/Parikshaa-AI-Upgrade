Gaon ke mele me `k` items hain, number `0` se `k-1`. **Items ka set** ek number `s` se likhte hain, `0` se `2^k - 1` tak: item `i` set me hai jab `s` ka bit `i` 1 ho.

Do stall, Asha aur Bala ke, items ka set `s` baantte hain. `s` ka har item theek ek stall ko jata hai. Asha set `t` ke saath apna stall `a[t]` tareekon se saja sakti hai, aur Bala set `u` ke saath `b[u]` tareekon se. Baantna **fair** hai jab dono stall ke items ki ginti me `d` se zyada farak na ho.

**Har set `s` ke liye, `s` ke saare fair baantne ke tareekon ka total nikalo**: un sab `t` aur `u` par `a[t] * b[u]` ka jod jinme koi item common na ho, dono milkar `s` banayein, aur unke size me farak `d` se zyada na ho. Har total modulo `998244353` print karo.

Function `fairSplit(k, d, a, b)` likho (Python aur C me: `fair_split`) jo `2^k` totals lautaye.
