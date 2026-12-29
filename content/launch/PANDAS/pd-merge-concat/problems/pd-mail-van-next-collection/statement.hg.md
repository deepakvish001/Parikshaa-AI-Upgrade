Har letter ke liye **uske apne office ki pehli van** dhoondho jo posting wale minute par ya uske baad aaye.

- `letters` ek DataFrame hai jiske columns `letter`, `office`, `time` hain.
- `vans` ek DataFrame hai jiske columns `van`, `office`, `time` hain. Ek office ki do vans kabhi same minute par nahi aati.
- Dono tables **kisi khaas order me nahi** hain. `time` minute number hai.
- Zyada se zyada `limit` minute ka wait chalta hai: bilkul `limit` ka wait theek hai.

**`next_van(letters, vans, limit)` likho** jo columns `letter`, `van`, `wait` wala **DataFrame return kare**, har letter ki ek row, **`letters` wale order me**. `wait` van ka minute minus posting minute hai. Agar us office ki koi van `limit` minute ke andar nahi aati, to `van` aur `wait` dono `-1`. `van` aur `wait` ki values whole numbers honi chahiye.
