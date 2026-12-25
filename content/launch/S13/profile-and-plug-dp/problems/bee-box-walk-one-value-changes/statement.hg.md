Bharatpur ke paas ek honey farm me bee boxes `r` rows aur `c` columns me rakhe hain. Row `i`, column `j` ka box khaali karne se `honey[i][j]` rupaye milte hain. Ye number negative bhi ho sakta hai: kuch boxes itne gusse wale hain ki dawai ka kharcha shahad se zyada hai.

Har subah Harpal ek **walk** karta hai. Wo kisi bhi box se shuru karta hai aur kisi bhi box par rukta hai. Ek box se wo usi row ya column me bilkul bagal wale box par jaata hai. Jis box par wo khada hota hai use khaali karta hai, pehle aur aakhri ko bhi, aur kisi box par do baar nahi aata. Walk me kam se kam ek box hota hai; sirf ek box ki walk bhi theek hai.

Kal ke liye `q` reports hain. Report `t` kehti hai: "row `a`, column `b` ka box apni purani value ki jagah `x` rupaye ka hai". Reports judti nahi hain: har report ke liye **baaki saare boxes ki values pehli table wali hain**.

**Har report ke liye batao ki Harpal ek walk me sabse zyada kitna kama sakta hai.**

Function `bestWalks(r, c, honey, reports)` likho (Python aur C me: `best_walks`) jo reports ke kram me jawab lautaye.
