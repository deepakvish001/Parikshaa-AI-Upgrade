Din ke ant me har item ka stock nikaalo.

Teen tables ke columns `item` aur `qty` hain: `stock` (subah ke pieces), `delivery` (aaye hue pieces) aur `sold` (bike hue pieces). Ek table me ek item ek hi baar aata hai. `delivery` **naye items** la sakti hai jo `stock` me nahi the. `delivery` aur `sold` khaali ho sakti hain.

**`day_end(stock, delivery, sold)` likho.** **Ek DataFrame return karo** jiska index item ka naam ho, aur integer columns `before`, `in`, `sold` aur `after = before + in - sold`. Jis table me item nahi hai wahan uski ginti `0` hai.

**Rows ka order:** pehle `stock` ke saare items uske order me, phir naye items `delivery` ke order me. Har bika item `stock` ya `delivery` me hai, aur jitna hai usse zyada kabhi nahi bikta.

Program rows ki ginti print karta hai, phir har row ke liye `item before in sold after`.
