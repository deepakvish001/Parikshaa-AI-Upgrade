**Poori tunnel saaf karne ka sabse kam total kharcha batao.** Tunnel `n` metre ki hai aur gas ke `k` kinds, `0` se `k - 1`. `gas[i]` metre `i` ke kinds `g` ke `2^g` ka sum hai: `gas[i] = 5` yaani kinds `0` aur `2`, `gas[i] = 0` saaf hawa.

Ise padosi metres ke **stretches** me kaato, har metre theek ek me. Ek crew ek stretch saaf karti hai, aur mask me stretch me kahin bhi maujood har gas kind ka ek filter chahiye.

- `f` filters se ek metre `price[f]`, jahan `price[0] ≤ price[1] ≤ ... ≤ price[k]`.
- Har crew ka ek baar `setup` bhi.

`cheapestClearing(n, k, setup, price, gas)` likho (Python aur C me: `cheapest_clearing`) jo ye kharcha lautaye.
