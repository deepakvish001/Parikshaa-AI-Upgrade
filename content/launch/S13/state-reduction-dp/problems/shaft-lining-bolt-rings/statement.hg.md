Ek nayi mine shaft `n` metre gehri hai. Usme upar se neeche tak, bina khaali jagah ke, steel ki lining lagti hai, **sections** me jo ek ke neeche ek baithte hain. Factory `1` se `k` metre tak ki har poori length ke sections banati hai. `L` metre ka section `price[L]` ka hai, aur har length ke jitne chaho utne khareed sakte ho.

Do pados ke sections ke bolt holes milne chahiye. Isliye **har section ki length apne theek upar wale section ki length ka multiple honi chahiye**. Barabar lengths theek hain. Sabse upar wala section kisi bhi length ka ho sakta hai.

Jahan depth `d` par ek section khatam hota hai aur agla shuru hota hai, wahan ek joint lagta hai. Uska kharcha `rock[d]` hai, kyonki har depth par rock alag hai. Depth `0` par joint nahi hota, aur depth `n` par bhi nahi.

**Sections aur joints ka sabse kam total kharcha nikaalo.** 1 metre ke sections hamesha chalte hain, to plan hamesha hota hai.

Function `leastLining(n, k, price, rock)` likho (Python aur C me: `least_lining`) jo ye kharcha lautaye.
