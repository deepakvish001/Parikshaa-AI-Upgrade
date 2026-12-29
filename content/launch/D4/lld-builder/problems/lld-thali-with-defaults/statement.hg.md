**`ThaliBuilder` class likho**, jo mehmaan ki ichchhaayein ek ek karke leti hai, jo usne nahi bataya wo khud bharti hai, aur `Thali` banati hai.

`Thali` class di hui hai. Uska constructor chhe values maangta hai: `Thali(sabzi, rotis, rice, spice, curd, extras)`.

`ThaliBuilder(sabzi)` ko sirf sabzi chahiye. In mein se har method ek ichchha rakhta hai aur wahi builder return karta hai:

- `rotis(count)`: kitni rotiyan, `0` bhi ek asli ichchha hai
- `rice(kind)`: chawal ki kism, ya `none`
- `spice(level)`: `1` se `5` tak
- `curd(wanted)`: true ya false
- `extra(name)`: ek extra jodta hai; wahi cheez do baar bhi aa sakti hai

Method dobara call ho to aakhri ichchha chalti hai, par `extra` hamesha jodta hai. Ichchhaayein kisi bhi kram mein aati hain.

`build()` naya `Thali` return karta hai. Jo mehmaan ne **kabhi nahi bataya**, uske liye ye defaults hain:

- rice `none` hai, spice `2` hai, aur extras nahi hain
- rotis bina chawal ke `4` aur chawal ke saath `2` hain
- curd spice `4` se true hai, warna false

`build()` kai baar call ho sakta hai, beech mein aur ichchhaayein aa sakti hain. **Defaults har `build()` mein naye tay hote hain**; jo mehmaan ne bataya wo waisa hi rehta hai.
