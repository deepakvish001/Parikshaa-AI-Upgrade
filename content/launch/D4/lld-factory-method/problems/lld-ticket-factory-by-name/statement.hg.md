**Bus ticket ki teen kisme aur `TicketFactory` class likho**, jo kism ke naam se ticket banati hai.

`Ticket` interface diya hua hai. Usme do methods hain: `ride(km)` `km` kilometre ki ek ride likhta hai, aur `fare()` ab tak ki saari rides ke rupaye return karta hai.

- `OrdinaryTicket()`: har kilometre ke `2` lagte hain.
- `ExpressTicket()`: har kilometre ke `3` lagte hain, aur har ride ke `20` alag se.
- `DayTicket()`: fare hamesha `100` hai, ek bhi ride na ho tab bhi.
- `TicketFactory()` mein ek method hai, `create(kind)`:
  - `ordinary`, `express` aur `day` us class ka ticket return karte hain.
  - **Har call naya ticket return karti hai** jispar koi ride nahi hoti. Ek hi kism ke ticket wale do log apni rides kabhi share nahi karte.
  - Koi aur word exception se mana hota hai: Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument`, JavaScript mein `Error`. Kisi doosri kism ka ticket kabhi mat do, aur khaali haath bhi mat lautao.

Bina ride wale `ordinary` ya `express` ticket ka fare `0` hai.

Tumhari classes ke aas paas ka program sirf `Ticket` aur `TicketFactory` ko jaanta hai. Wo exception pakadta hai aur `refused` print karta hai.
