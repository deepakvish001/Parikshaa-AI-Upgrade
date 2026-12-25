Ek railway me `n` stations aur `n − 1` tracks hain, aur har station se har dusre station tak jaa sakte hain. Station `1` **terminus** hai. Station `i` par roz `crowd[i]` passengers hote hain.

Kisi bhi station se bina wapas mude terminus tak theek ek hi raasta hai. Station `v` ka **helper** wo pehla station hai, `v` se terminus ke raaste par (`v` ko chhod kar), jiski crowd `crowd[v]` se **strictly zyada** ho.

**Har station ka helper batao, ya 0 agar koi nahi.**

Tracks kisi bhi order me diye hain, aur track ke dono sire bhi kisi bhi order me. Function `busierStation(n, crowd, a, b)` likho (Python aur C me: `busier_station`), jahan track `i`, `a[i]` aur `b[i]` ko jodta hai. Ye stations `1` se `n` tak ke helpers lautata hai.
