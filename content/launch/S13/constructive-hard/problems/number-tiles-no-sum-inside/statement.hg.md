Pune ki ek puzzle banane wali ke paas `n` lakdi ki tiles hain jin par alag alag positive numbers hain. Wo inme se kuch ko "jod dhoondho" puzzle ke set ki tarah bechna chahti hai. Kharidne walon ko set ke andar hi sasta jawab nahi milna chahiye.

Tiles ka set **safe** hai agar set ki koi tile set ki theek `k` tiles ke jod ke barabar na ho. Aise jod me ek hi tile kai baar li ja sakti hai. `k = 2` ke liye set `2 3 5` safe nahi hai kyunki `2 + 3 = 5`, aur `2 4` safe nahi hai kyunki `2 + 2 = 4`. `k = 3` ke liye set `2 4` safe hai, par `2 4 8` nahi, kyunki `2 + 2 + 4 = 8`.

**Kam se kam `n / (k + 1)` tiles chuno jo safe set banayen.** Aisa set hamesha hota hai. Uska sabse bada hona zaroori nahi. Agar kai hon, to koi bhi ek print karo.

Function `safeTiles(k, tiles)` likho (Python aur C me: `safe_tiles`) jo chune hue numbers lautaye.
