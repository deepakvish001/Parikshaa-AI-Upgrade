**`Deck`, `Table`, `Pips`, `BestSuit` aur `WithPairs` classes likho**: deck se cards hands mein jaate hain, aur koi bhi rule hand ko score kar sakta hai.

Diya hua hai `Card` class, jiske fields hain `rank` (1 se 13) aur `suit` (`c`, `d`, `h` ya `s`), aur `Scoring` interface jisme ek method hai, `score(cards)`: cards ki ek list ke points.

- `Deck(cards)`: pehle se shuffle ki hui list, upar ka card pehle.
  - `draw()` upar ka card nikaalkar return karta hai, ya null (Python `None`) jab deck khaali ho.
  - `putUnder(card)` use sabse neeche rakhta hai.
  - `left()` cards ki ginti deta hai.
- `Table(names, deck)`: saare hands khaali shuru hote hain.
  - `deal(count)` har player ko `count` cards deta hai, **ek baar mein ek card**, `names` ke kram mein round ke baad round, aur true return karta hai. Deck mein sabke liye kam cards hon to kuch nahi baantta aur false return karta hai.
  - `swap(name, place)`: hand ka `place` wala card, ginti 1 se, deck ke neeche jaata hai, aur jo card deck ke upar tha wo hand ke **ant** mein aata hai. True return karta hai. Aisi jagah na ho ya deck khaali ho to kuch nahi badalta aur false return hota hai.
  - `hand(name)` cards usi kram mein deta hai jisme wo aaye.
  - `score(name, scoring)` is rule se hand ke points deta hai.
  - `best(scoring)` sabse zyada points wale saare players ke naam deta hai, `names` ke kram mein.

Teen rules, pehle do mein khaali hand ka `0`:

- `Pips(limit)`: card apna rank ginta hai, par 11, 12 aur 13 ke 10 ginte hain. Agar jod `limit` se bada hai, to score `0` hai.
- `BestSuit()`: ek hi suit ke ranks ka sabse bada jod.
- `WithPairs(inner, bonus)`: `inner` rule ka score, aur har us rank ke liye `bonus` zyada jo do ya zyada baar hai.

Program ke paas apna ek rule hai, aur `inner` koi bhi rule ho sakta hai. **Jise tumhari classes se list mili, ya jisne unhe list di, wo use sort ya khaali kar sakta hai**; isse koi deck, hand ya score nahi badalna chahiye. Python mein: `put_under`.
