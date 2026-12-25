Shop ka cash box class `Till` hai, pehle se likhi. Uska paisa **protected** field `cash` mein hai; `take(a)` paisa jodta hai, aur `pay(a)` tabhi `a` deta hai jab `cash` kaafi ho, aur `true` ya `false` lautata hai. Har take aur har safal payment `served()` mein ginti jaati hai.

**Class `ShopTill` likho, `Till` ka child, jiske paas ek safe bhi ho.** Safe shuru mein khaali hai.

- `ShopTill(int opening)` till ko `opening` cash se shuru karta hai.
- `lock(keep)`: cash `keep` se zyada ho to `keep` se upar ka sab safe mein chala jaata hai. Warna kuch nahi hota.
- `pay(a)`: cash kam ho par cash aur safe milkar kaafi hon, to **sirf kam pad rahi rakam** safe se cash mein lao, phir pay karo. Dono milkar bhi kam hon to kuch mat badlo aur `false` lautao.
- `safe()` safe ka paisa lautata hai.
