**`TicketStock` class likho**, bahut shows ke tickets aur unka paisa, taaki koi ticket do baar na bike aur har sale sahi daam par ho.

`PriceList` interface diya hua hai: `priceOf(show, left)` ek ticket ka daam rupaye mein hai jab show ke `left` tickets bache hon. Jitne kam bache, utna mehnga.

- `TicketStock(prices)`: bina ticket aur bina paise ke shuru hota hai.
- `add(show, count)`: is show ke `count` aur tickets; show naya bhi ho sakta hai.
- `sell(show, count)`: `count` tickets ek saath bechta hai, ya ek bhi nahi. `count` se kam bache hon ya show unknown ho, to `-1` return karta hai aur kuch nahi badalta. Warna sabka daam `priceOf(show, left)` hai, jahan `left` is sale se **pehle** ki ginti hai. Tickets stock se nikalte hain, paisa kul kamaai mein judta hai, aur is sale ka paisa return hota hai.
- `left(show)`: bache hue tickets, unknown show ke liye `0`.
- `taken()`: saare shows ka kul paisa.

**Saare methods bahut threads se ek saath call ho sakte hain.** Nateeja aisa ho jaise sales ek ke baad ek hui hon, kisi bhi kram mein: do sales ek hi `left` istemal na karein.
