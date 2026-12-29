Diye gaye har word ko crossword grid ke ek slot me rakho taaki cross karne wale words match karein.

Grid me `rows` lines aur `cols` columns hain. `-` cell me letter chahiye. `+` cell deewar hai aur `+` hi rehta hai.

**Slot** `-` cells ki wo line hai, row me across ya column me down, jo aur lambi nahi ho sakti: usse theek pehle aur baad me deewar ya grid ka kinara hai. Sirf **2 ya zyada** cells wali line slot hai; row me deewaron ke beech akela `-` sirf down slot ka hissa hai.

Words theek utne hain jitne slots. Har word theek ek slot me jaata hai, left se right ya upar se neeche. Cross karne wale slots ek cell share karte hain, aur dono words me wahan same letter chahiye.

**Bhari hui grid print karo.** Tests me use bharne ka theek ek tareeka hai.

Recursive function `fillSlot(i)` likho (Python aur C me: `fill_slot`):

- slots `0` se `i - 1` me words pehle se hain;
- slot `i` me sahi lambai ke unused words try karo, har letter grid se check karo, word likho, aur `fillSlot(i + 1)` call karo;
- wo fail ho to word wapas nikaalo, **sirf** is word ke likhe cells saaf karke, aur agla try karo;
- har slot bhar jaaye to `true` lautao.

Sabse lambe slots pehle bharo. Grid zyada se zyada `8 × 8` aur words zyada se zyada `8`, to recursion `9` calls se gehri nahi.
