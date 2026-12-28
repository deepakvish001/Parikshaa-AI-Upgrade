Model khud seekh sakta hai ki text ki har jagah ka kya matlab hai. Wo ek table `P` rakhta hai, jisme har **seat** (jagah) 0, 1, 2, ... ke liye `d` numbers ki ek row hai, aur training in rows ko baaki weights ki tarah hi badalti hai.

Ek batch mein `B` texts hain, har ek `T` jagahon mein rakha hai. Chhote text ko **baayein taraf** **padding**, yaani khaali jagahon, se bhara jaata hai. Array `real` batata hai ki kis jagah asli token hai: asli ke liye 1, padding ke liye 0. Text ka pehla asli token seat 0 par baithta hai, agla seat 1 par, aur aise hi aage, padding chahe jahan khatam ho. Padding ki koi seat nahi hoti.

**Forward.** Seat `s` wale asli token ke vector mein `P` ki row `s` judti hai. Padding ka vector jaisa hai waisa hi rehta hai.

$$H_{b,t} = E_{b,t} + P_{s(b,t)} \quad \text{for a real token}$$

**Backward.** Tumhe `G` diya hai, yaani `H` ke hisaab se loss ka gradient (`H` ke har number se loss kitna badalta hai). Row `r` ka gradient batch ke un **saare** asli tokens ke `G` ka jod hai jo seat `r` par baithe hain:

$$D_r = \sum_{b,t\,:\,s(b,t) = r} G_{b,t}$$

Jis row ko koi use nahi karta, uska gradient 0 hai. `G` mein padding wali jagahon par bhi numbers ho sakte hain; unhe nahi ginna.

**`add_seats(E, real, P, G)` likho.** `E` aur `G` float64 hain, shape `(B, T, d)`; `real` int64 hai, shape `(B, T)`; `P` float64 hai, shape `(L, d)`, aur `L` sabse lambe text ke liye kaafi hai. `H`, shape `(B, T, d)`, aur `D`, shape `(L, d)`, return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
