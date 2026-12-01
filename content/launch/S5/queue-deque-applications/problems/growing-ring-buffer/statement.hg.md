Nagpur station ka parcel office intezaar kar rahe parcels ke tags ek program me rakhta hai. Program unhe `cap` slots ki ek **ring** me rakhta hai: `front` sabse purane tag ka slot hai, `count` rakhe hue tags ki ginti hai, aur agla tag slot `(front + count) % cap` me jaata hai. Shuru me ring me `cap = c0` khaali slots hain, `front = 0` aur `count = 0`.

Ring kabhi tag mana nahi karti. Jab tag aata hai aur ring **bhari** hai (`count == cap`), to program pehle ring ko **badhata** hai:

1. wo `2 · cap` khaali slots ki nayi ring banata hai;
2. wo rakhe hue tags ko **queue ke kram me** (sabse purana pehle) nayi ring ke slots `0, 1, …, count - 1` me copy karta hai;
3. wo `front = 0` set karta hai aur `cap` doguna karta hai.

Phir naya tag hamesha ki tarah rakha jaata hai. Program `copies` bhi rakhta hai, saari growths me copy hue tags ki kul ginti.

`q` commands hain, har line par ek:

- `P x`: tag `x` aata hai (ring bhari ho to pehle badhao).
- `O`: sabse purana tag jaata hai. Use print karo, ya `EMPTY` agar kuch nahi rakha. Uska slot khaali ho jaata hai.

**Commands chalao aur har `O` ka jawab print karo. Ant me `cap`, `front` aur `copies` ek line me print karo, aur phir raw ring ek line me: saare `cap` slots slot 0 se, khaali slot ke liye `.`.**

Teen functions likho: `grow()`, `pushItem(x)` aur `popItem()` (Python aur C me: `grow`, `push_item` aur `pop_item`). Khaali ring ke liye `popItem()` `-1` lautata hai.
