**Har station ka helper batao, ya 0 agar koi nahi.**

- `n` stations aur `n − 1` tracks hain, aur har station se har dusre station tak ja sakte hain.
- Station `1` **terminus** hai. Station `i` par roz `crowd[i]` passengers hote hain.
- Station `v` ka **helper** `v` se terminus ke raaste par (`v` ko chhod kar) wo pehla station hai jiski crowd `crowd[v]` se **strictly zyada** ho.
- Tracks kisi bhi order me diye hain, aur track ke dono sire bhi kisi bhi order me.

Function `busierStation(n, crowd, a, b)` likho (Python aur C me: `busier_station`), jahan track `i`, `a[i]` aur `b[i]` ko jodta hai. Ye stations `1` se `n` tak ke helpers lautata hai.
