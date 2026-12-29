Ek kharid aur baad me ek bikri se sabse achha profit nikaalo, jab rukna padta hai aur roz ka kiraya lagta hai. Din `i` par crate ka price `price[i]` hai. **Ek** kaccha crate khareedo, rakho, aur baad ke kisi din becho.

Crate pakne me kam se kam `d` din lagte hain: din `i` par kharida to sirf aise din `j` par bech sakte ho jahan `j - i ≥ d`. Kharid aur bikri ke beech har din ka `c` rupaye kiraya lagta hai, to profit `price[j] - price[i] - c × (j - i)` hai.

**Sabse bada profit batao.** Trade na karna bhi chun sakte ho. Isliye koi allowed trade zero se upar profit na de to jawab `0` hai.

Function `bestProfit(price, d, c)` likho (Python aur C me: `best_profit`).
