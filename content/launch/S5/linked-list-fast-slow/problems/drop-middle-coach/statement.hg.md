Itarsi railway yard me shunting team har rake ko nikalne se pehle check karti hai. Rake coaches ki ek line hai jo ek ke peeche ek jude hote hain, engine ke paas se shuru. Har coach par ek code likha hai, aur yard log sirf ye batata hai ki har coach ke **theek peeche** kaunsa coach juda hai. Coaches `1` se `n` tak numbered hain, par numbers sirf label hain: rake kisi bhi kram me ho sakti hai.

`h` engine ke paas wala coach hai. Har coach `i` ke liye, `next[i]` wo coach hai jo `i` ke theek peeche juda hai, ya `0` agar `i` aakhri hai.

Aaj wheel inspector har rake ka **beech** wala coach pit line par bhejna chahte hain. Engine se jagahein gino: coach `h` jagah 1 par hai, uske peeche wala jagah 2 par, aur aise hi aage. Odd ginti ke coaches me ek beech hota hai. Even ginti me do hote hain, aur inspector **pehla** lete hain, jo engine ke paas hai. Team us coach ko alag karti hai aur uske aage wale coach ko uske peeche wale coach se jod deti hai.

**Har rake ke liye, bache hue coaches ke codes print karo, engine se end tak. Agar koi coach na bache, to `empty` print karo.**

Ek function `deleteMiddle(nxt, head)` likho jo beech ka coach **sirf `next` links badal kar** hataye aur uske baad engine ke paas wala coach lautaye (`0` agar koi nahi). Rake par **ek baar** chalo aur `O(1)` extra memory use karo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** Hataya gaya coach jagah `(n + 1) / 2` (integer division) par hai. `n = 2` ke liye ye jagah 1 hai: engine ke paas wala coach khud jaata hai, aur jawab doosre coach se shuru hota hai.
