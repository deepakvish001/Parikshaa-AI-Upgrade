Ek shop ke paas teen chhoti tables hain, har ek mein columns `item` aur `qty`: `stock` (subah ke pieces), `delivery` (aaye hue pieces) aur `sold` (bike hue pieces). Ek table mein ek item ek hi baar aata hai. `delivery` **naye items** la sakti hai jo `stock` mein nahi the. `delivery` aur `sold` khaali ho sakti hain.

**`day_end(stock, delivery, sold)` likho.** Ek DataFrame return karo jiska index item ka naam ho, aur integer columns `before`, `in`, `sold` aur `after = before + in - sold`. Jis table mein item nahi hai wahan uski ginti `0` hai.

**Rows ka order:** pehle `stock` ke saare items uske order mein, phir naye items `delivery` ke order mein. Har bika item `stock` ya `delivery` mein hai, aur jitna hai usse zyada kabhi nahi bikta.

Program rows ki ginti print karta hai, phir har row ke liye `item before in sold after`.
