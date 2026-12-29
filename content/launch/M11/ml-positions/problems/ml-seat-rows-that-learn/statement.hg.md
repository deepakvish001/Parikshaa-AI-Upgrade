Padding **baayein** ho to token vectors me seekhi hui position rows jodo, aur position table ka gradient nikaalo.

Table `P` me har **seat** (position) 0, 1, 2, ... ke liye `d` numbers ki ek row hai. Batch me `B` texts hain, har ek `T` jagahon me rakha. Array `real` batata hai kis jagah asli token hai: asli ke liye 1, padding ke liye 0. Text ka pehla asli token seat 0 par baithta hai, agla seat 1 par, aur aage aise hi, padding jahan bhi khatam ho. Padding ki koi seat nahi.

**Forward.** Seat `s` wale asli token ke vector me `P` ki row `s` judti hai. Padding ka vector waisa hi rehta hai.

$$H_{b,t} = E_{b,t} + P_{s(b,t)} \quad \text{for a real token}$$

**Backward.** Tumhe `G` diya hai, `H` ke saapeksh loss ka gradient. Row `r` ka gradient batch ke un **saare** asli tokens ke `G` ka sum hai jo seat `r` par hain:

$$D_r = \sum_{b,t\,:\,s(b,t) = r} G_{b,t}$$

Jis row ko koi use nahi karta, uska gradient 0 hai. `G` me padding jagahon par bhi numbers ho sakte hain; wo nahi ginne chahiye.

**`add_seats(E, real, P, G)` likho.** `E` aur `G` `(B, T, d)` shape ke float64 hain, `real` `(B, T)` shape ka int64, `P` `(L, d)` shape ka float64, aur `L` sabse lambe text ke liye kaafi hai. **`H` return karo**, shape `(B, T, d)`, aur `D`, shape `(L, d)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
