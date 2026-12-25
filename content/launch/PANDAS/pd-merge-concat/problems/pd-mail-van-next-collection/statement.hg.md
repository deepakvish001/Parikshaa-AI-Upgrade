Letter boxes mail vans khali karti hain. Chitthi **apne office ki pehli van** se jaati hai jo posting wale minute par ya uske baad aaye.

DataFrame `letters` ke columns `letter`, `office`, `time` hain. DataFrame `vans` ke columns `van`, `office`, `time` hain; ek office ki do vans kabhi same minute par nahi aati. Dono tables **kisi khaas order mein nahi** hain. `time` minute number hai.

Office ka vaada hai ki zyada se zyada `limit` minute intezaar hoga: bilkul `limit` ka wait theek hai.

**`next_van(letters, vans, limit)` likho** jo columns `letter`, `van`, `wait` wala DataFrame return kare, har letter ki ek row, **`letters` wale order mein**. `wait` van ka minute minus posting minute hai. Agar us office ki koi van `limit` minute ke andar nahi aati, to `van` aur `wait` dono `-1`. `van` aur `wait` ki values whole numbers honi chahiye.
