`k` items hain, `0` se `k-1`. Items ka set ek number `s` hai, `0` se `2^k - 1`: item `i` set me hai jab `s` ka bit `i` 1 ho. `s` ka har item do me se theek ek stall ko jaata hai. Asha set `t` ko `a[t]` tareekon se saja sakti hai aur Bala set `u` ko `b[u]` se. Split **fair** hai jab dono ke items ki ginti me `d` se zyada farak na ho.

**Har set `s` ke liye uske saare fair splits ke tareekon ka total nikalo**: un sab `t` aur `u` par `a[t] * b[u]` ka jod jinme koi item common na ho, milkar `s` banayein, aur size ka farak `d` se zyada na ho. Har total modulo `998244353` print karo.

Function `fairSplit(k, d, a, b)` likho (Python aur C me: `fair_split`) jo `2^k` totals lautaye.
