**Ek class `Server` likho, taaki light-bill site ke kai servers milkar bank ko ek window me `limit` se zyada payments kabhi na bhejein, jabki wo aapas me kabhi-kabhi hi baat karte hain.**

Windows time 0, `window`, `2 * window` aur aise hi aage par shuru hoti hain. Program `n` objects `Server(number, n, limit, window)` banata hai, number 0 se `n - 1` tak. `now` kabhi peeche nahi jaata aur sab servers ke liye same hai.

**Syncs ke beech** server ko bas itna pata hota hai: apni settings, apne yahan kya hua, aur apne pichhle syncs me use kya mila. Uske paas kuch **passes** hote hain:

- Har window ke shuru me, chahe usme pehli call `report` hi ho, har server ke paas `limit // n` passes hote hain, aur jin servers ka number `limit % n` se kam hai unke paas 1 aur. Pichhli window ke bache passes khatam ho jaate hain.
- `allow(now)`: yahan ek payment aayi hai. Pass ho to 1 kharch karke `True` lautao, warna `False`.

**Sync** ek hi second ke andar hota hai, un servers ke beech jo ek doosre tak pahunch sakte hain (2 ya zyada). Program pehle unme se har ek par `report(now)` call karta hai; jo tum doosron ko batana chaho wo lautao. Phir har ek par `learn(now, reports)` call karta hai, pairs `(number, report)` ki wahi list ke saath, apna pair bhi usme, sabse chhota number pehle; usme har server apne naye passes khud nikaalta hai. Jo servers is sync me nahi hain, unhe kuch pata nahi chalta aur unke passes unhi ke paas rehte hain.

Sync wale servers ke bache passes, kul `pool`, zaroorat ke hisaab se phir baante jaate hain:

- Server ki **need** hai 1 plus us par aayi payments, serve hui ya mana. Ye ginti uske har sync par aur har nayi window par phir 0 se shuru hoti hai.
- Sync wale servers ki needs ka jod `total` hai; har ek ko `pool * need // total` passes milte hain.
- Jo passes bach jaayein wo sync wale servers ko milte hain, har ek ko 1, sabse chhota number pehle.

**Java, C++ aur JavaScript me.**

- Java aur C++: `report` ek `long[]` (`vector<long long>`) lautata hai, jisme tum jitne chaaho utne numbers rakh sakte ho. `learn` ko `Report` ki list milti hai; har ek me server ka `number` hai aur `said`, yaani us server ne jo report kiya. Java me inhe `r.number()` aur `r.said()` se padhte hain.
- JavaScript: `report` kuch bhi lauta sakta hai. `learn` ko ek array milta hai, jiska har item pair `[number, report]` hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
