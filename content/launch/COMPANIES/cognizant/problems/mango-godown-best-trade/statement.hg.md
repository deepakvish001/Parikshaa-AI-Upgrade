Salim aam bechta hai. Din `i` par ek crate ka market price `price[i]` hai. Wo kisi din **ek** kaccha crate kharidega, use kiraye ke godown me rakhega, aur baad ke kisi din bechega.

Crate ko pakne me kam se kam `d` din lagte hain: agar din `i` par kharida, to sirf aise din `j` par bech sakta hai jahan `j - i ≥ d` ho. Godown kharidne aur bechne ke beech ke har din ke `c` rupaye leta hai, to profit `price[j] - price[i] - c × (j - i)` hai.

**Sabse bada profit batao jo wo kama sakta hai.** Wo trade na karna bhi chun sakta hai. Isliye agar koi allowed trade zero se upar profit na de, to jawab `0` hai.

Function `bestProfit(price, d, c)` likho (Python aur C me: `best_profit`).
