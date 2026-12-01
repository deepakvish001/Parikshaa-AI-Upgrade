Har Sunday hostel ke notice board par ek chhota crossword lagta hai, jo mess secretary Ananya banati hai. Is hafte usne khaali grid banaya aur uske neeche jawaabon ki list likh di, par ye batana bhool gayi ki kaunsa jawaab kahan jaata hai. Grid bharne me uski madad karo.

Grid me `rows` lines aur `cols` columns hain. `-` waala cell khaali hai aur use ek letter milna hai. `+` waala cell deewar hai aur `+` hi rehta hai.

**Slot** `-` cells ki ek line hai, ek row me bagal-bagal (across) ya ek column me ek ke neeche ek (down), jise aur lamba nahi kiya ja sakta: uske theek pehle aur theek baad waale cells deewar hain ya grid ke bahar. Sirf **2 ya zyada** cells waali lines slots hain. Row me do deewaron ke beech akela `-` cell across slot nahi hai; wo kisi down slot ka hissa hai.

Words theek utne hi hain jitne slots. Har word theek ek slot me jaata hai aur har slot ko theek ek word milta hai, left se right ya upar se neeche padha jaata hai. Jab do slots cross karte hain, to wo ek cell share karte hain, aur dono words ka wahan same letter hona chahiye.

**Bhara hua grid print karo.** Tests ki puzzles ko bharne ka theek ek hi tareeka hai, to jawaab unique hai.

Ek recursive function `fillSlot(i)` likho (Python aur C me: `fill_slot`):

- slots `0` se `i - 1` tak me pehle se unke words hain;
- ye slot `i` me sahi length ke unused words try karta hai, har letter ko grid me pehle se rakhe letters se check karta hai, word likhta hai, aur `fillSlot(i + 1)` call karta hai;
- agar wo call fail ho, to ye word ko wapas nikaalta hai, **sirf** un cells ko khaali karke jo is word ne likhe the, aur agla word try karta hai;
- jab har slot bhar jaaye to ye `true` return karta hai.

Sabse lambe slots pehle bharo. Grid zyada se zyada `8 × 8` hai aur zyada se zyada `8` words hain, to recursion zyada se zyada `9` calls gehri hai.
