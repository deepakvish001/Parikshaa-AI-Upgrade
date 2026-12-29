**`Deck`, `Table`, `Pips`, `BestSuit` aur `WithPairs` classes likho**: deck se hands mein cards bante hain, aur unhi hands ko kisi bhi rule se score kiya ja sakta hai.

Diya hua hai `Card` class, jiske fields hain `rank` (1 se 13) aur `suit` (`c`, `d`, `h` ya `s`), aur `Scoring` interface jisme ek method hai, `score(cards)`: cards ki ek list ke points.

- `Deck(cards)`: list ka pehla card sabse upar hai. Deck pehle se shuffle ho chuka hai.
  - `draw()` upar ka card nikaalkar return karta hai, ya null (Python `None`) jab deck khaali ho.
  - `putUnder(card)` card ko sabse neeche rakhta hai.
  - `left()` batata hai deck mein kitne cards hain.
- `Table(names, deck)`: har player khaali hand se shuru karta hai.
  - `deal(count)` har player ko `count` cards deta hai, **ek baar mein ek card**, `names` ke kram mein round ke baad round. Agar deck mein sabke liye kam cards hain, to kuch nahi baantta aur false return karta hai, warna true.
  - `swap(name, place)`: player apne hand ka `place` wala card deta hai, ginti 1 se. Pehle deck ka upar wala card hand ke **ant** mein aata hai, phir purana card deck ke neeche jaata hai. True return karta hai. Agar hand mein aisi jagah nahi ya deck khaali hai, to kuch nahi badalta aur false return hota hai.
  - `hand(name)` hand ke cards deta hai, usi kram mein jisme wo aaye.
  - `score(name, scoring)` is rule se hand ke points deta hai.
  - `best(scoring)` sabse zyada points wale saare players ke naam deta hai, `names` ke kram mein.

Scoring ke teen rules:

- `Pips(limit)`: card apna rank ginta hai, par 11, 12 aur 13 ke 10 ginte hain. Agar jod `limit` se bada hai, to score `0` hai.
- `BestSuit()`: har suit ke ranks jodo; chaaron mein sabse bada jod score hai.
- `WithPairs(inner, bonus)`: `inner` rule ka score, aur har us rank ke liye `bonus` zyada jo hand mein do ya zyada baar hai.

Program ke paas apna ek scoring rule bhi hai, aur `inner` koi bhi rule ho sakta hai. **Jise tumhari classes se cards ki list mili, ya jisne unhe list di, wo baad mein us list ko sort ya khaali kar sakta hai**; isse koi deck, koi hand aur koi score nahi badalna chahiye. Khaali hand ka score `Pips` aur `BestSuit` mein `0` hai. Python mein naam `put_under` hai.
