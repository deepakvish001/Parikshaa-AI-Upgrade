**Ek chain mein teen classes likho: `Coach`, uska child `SleeperCoach`, aur uska child `AcCoach`.** Har level apni ek value jaanta hai, description mein ek line jodta hai, aur apni value ke badlaav khud sambhalta hai.

- `Coach(name, seats)` ki key `seats` hai, `1` se `100` tak allowed.
- `SleeperCoach(name, seats, berths)` key `berths` jodta hai, `1` se abhi ki seats tak allowed.
- `AcCoach(name, seats, berths, degrees)` key `degrees` jodta hai, `16` se `30` tak allowed.

Constructor ko di gayi values hamesha allowed hoti hain; unhe mat jaancho. Teeno ke ye methods hain:

- `describe()` `key:value` texts ki list deta hai, har level ki ek, sabse upar wala level pehle: `seats:72`, phir `berths:60`, phir `degrees:22`. Jise list mile wo use badal sakta hai; coach nahi badalna chahiye.
- `card()` ek text deta hai, beech mein ek space: naam, kitni lines hain, aur phir lines: `b1 2 seats:72 berths:60`.
- `change(key, value)` nayi value set karke `true` deta hai. Value allowed na ho ya is coach mein aisi key na ho to `false` deta hai aur kuch nahi badalta.

**Ek niyam levels ke aar paar hai:** jis coach mein berths hain, wahan `seats` abhi ki berths se neeche nahi ja sakti.

Program ka apna chautha level hai, `RoyalCoach`, tumhare `AcCoach` ka child. Wo key `lamps` jodta hai aur baaki sab tumhari classes ko de deta hai. `card` uske liye bhi sahi hona chahiye.

Tum apne methods bhi jod sakte ho.
