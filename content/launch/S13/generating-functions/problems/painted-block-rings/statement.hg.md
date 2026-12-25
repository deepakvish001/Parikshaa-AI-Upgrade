Ek lab plastic ke blocks se models banati hai. Length `l` ka block ek line me `l` jagah gherta hai, aur length `l` ke blocks kuch **kinds** me aate hain. Kinds ki list kho gayi hai. Sirf chains ka record bacha hai: `T_i` length `i` ki alag **chains** ki ginti hai, modulo `998244353`. Chain blocks ki ek line hai jiski kul length `i` ho; do chains alag hain agar unki kinds ki line alag ho. Har kind kitni bhi baar lag sakti hai.

Ab lab ko **painted rings** chahiye. Length `i` ki ring me jagah `1` se `i` tak clockwise number hain, aur jagah `i` ke baad jagah `1` aati hai.

- Blocks har jagah ko theek ek baar gherte hain. Block jagah `i` se jagah `1` par bhi ja sakta hai. Blocks palte nahi ja sakte.
- Har block ko `k` paints me se ek milta hai. Jo do blocks chhoote hain, unke paints alag hone chahiye.
- Agar ring sirf ek block ki ho, to block khud ko chhoota hai, isliye aisi ring allowed nahi. Do blocks ki ring me dono blocks chhoote hain.

Do rings alag hain agar kisi jagah par kind alag ho, ya paint alag ho, ya koi block alag jagah se shuru ho. Ghumayi hui rings alag gini jaati hain.

**`1` se `n` tak har length `i` ke liye painted rings ki ginti batao, modulo `998244353`.** Record se jawab hamesha tay ho jaata hai.

Function `countRings(n, k, chains)` likho (Python aur C me: `count_rings`) jo ye `n` numbers lautaye; `chains[i]` hi `T_i` hai, aur `chains[0]` khaali chain ke liye `1` hai.
