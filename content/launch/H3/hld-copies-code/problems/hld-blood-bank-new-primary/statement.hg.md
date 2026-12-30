**Ek class `Group` likho jo blood bank ke servers ke logs rakhe, crash ke baad naya primary promote kare, aur khoye hue writes ki list de.**

Program ek `Group(names)` banata hai. Saare servers khaali logs ke saath up hain, aur `names[0]` primary hai. Pehle primary ka **term** 1 hai; har promotion par naye primary ko agla term milta hai, chahe wo pehle bhi primary raha ho. Har write us primary ka term rakhta hai jisne use liya tha.

- `write(item)`: primary apne log ke ant me `item` jodta hai. `True` lautao, ya `False` jab koi primary na ho.
- `copy(name, n)`: server apna log primary ke log se milata hai. Wo shuru ka common hissa rakhta hai, uske baad ka sab drop karta hai, phir primary ke agle `n` writes leta hai (kam hon to saare). Drop kiye items log ke kram me lautao.
- `crash(name)`: server down ho jaata hai; uska log bana rehta hai. Wo primary tha to promote karo; warna `None` lautao.
- `back(name)`: server apne purane log ke saath phir up hai; abhi kuch drop nahi hota. Koi primary na ho to promote karo; warna `None` lautao.
- `log()`: primary ke log ke items kram se lautao; koi primary na ho to `[]`.

**Promote karna** yaani up servers me se sabse advanced log wala chunna:

1. Jiske aakhri write ka term bada hai, wo jeetta hai. Khaali log ka term 0 hai.
2. Barabar ho to lamba log.
3. Phir bhi barabar ho to `names` me pehle wala server.

`(winner, lost)` lautao. `lost` un items ki list hai, log ke kram me, jo pichhle primary (chahe wo ab band ho) ke log me us shuruaati hisse ke baad hain jo winner ke log se common hai. Koi server up na ho to koi primary nahi hai: `(None, [])` lautao. Promotion me koi log nahi badalta.

**Java, C++ aur JavaScript me.**

- Java aur C++: `crash` aur `back` ek `Promotion` lautate hain jisme `winner` aur `lost` hain, ya koi promote na hua ho to `null` (Java) ya `nullopt` (C++). Koi server up na ho to `winner` ki jagah `null` ya `nullopt` hai, aur `lost` khaali hai.
- JavaScript: `crash` aur `back` array `[winner, lost]` lautate hain, ya koi promote na hua ho to `null`. Koi server up na ho to `[null, []]` lautao.
