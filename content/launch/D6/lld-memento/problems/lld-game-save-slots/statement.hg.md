**`Hero` aur `SaveShelf` classes likho**: ek game jo khud ko save kar sake, aur ek shelf jo kisi bhi game ke saves kuch named slots mein rakhe.

Do interfaces diye hue hain. `Memo` mein koi method nahi hai: ye ek save hai jise sirf uska game samajhta hai. `Game` mein `save()` hai, jo `Memo` return karta hai, aur `load(memo)`, jo game ko us pal par wapas le jaata hai.

`Hero()` ek `Game` hai. Wo `0` coins aur khaali bag se shuru hota hai.

- `earn(amount)` coins jodta hai. `pick(item)` item ko bag ke end mein rakhta hai; ek hi item do baar ho sakta hai.
- `drop(item)` aisa pehla item nikaalta hai; na ho to `false`, warna `true`.
- `coins()`, aur `bag()`: items apne kram mein.

`SaveShelf(limit)` mein zyada se zyada `limit` slots bhare hote hain.

- `save(slot, game)` ek word return karta hai:
  - `locked`: slot locked hai; kuch nahi badalta.
  - `replaced`: slot bhara hua tha. Use naya save milta hai aur ab wo **sabse naya** slot hai.
  - `saved`: naya slot bharta hai. Shelf limit par thi to pehle sabse purana slot jo locked nahi hai khaali hota hai.
  - `full`: shelf limit par hai aur har slot locked hai; kuch nahi badalta.
- `load(slot, game)`: wo save game mein load karta hai. Slot khaali ho to `false`. Slots ka kram wahi rehta hai.
- `lock(slot)`, `unlock(slot)`: slot khaali ho to `false`, warna `true`, tab bhi jab kuch na badle.
- `slots()`: bhare hue slots, sabse purane save se sabse naye tak.

`saved` aur `replaced` ke liye `game.save()` ko **theek ek baar** call karo, aur `locked` aur `full` ke liye kabhi nahi. Ek save kai baar load ho sakta hai, usi class ke naye game mein bhi.

Program ka apna ek game hai, `Race`, ek doosri shelf par.
