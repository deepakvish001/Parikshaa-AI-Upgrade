Aise rental contract ke monthly bills banao jiske mahine contract ke din se shuru hote hain.

Ek builder ne 30 January se crane li. Usne March ka bill wapas bhej diya, kyunki wo 30 ki jagah 28 se shuru hota tha.

**`rent_bills(start, last, rates)` likho.** `start` aur `last` kiraye ka pehla aur aakhri din hain. `rates` dicts ki list hai: `from` (date) aur `paise` (poore mahine ke), kisi khaas kram mein nahi. Dates `2026-01-30` jaise text hain.

1. Pehla mahina `start` par shuru hota hai, har agla `start` se ek aur calendar month baad, aur har ek agle ke shuru hone se ek din pehle khatam hota hai.
   - `start` apne mahine ka aakhri din ho, to har mahina kisi mahine ke aakhri din shuru hota hai: 30 April, 31 May, 30 June.
   - Warna har ek `start` wale din number par shuru hota hai, ya mahina chhota ho to uske aakhri din: 30 January, 28 February, 30 March.
2. Mahine par wo rate lagta hai jiska `from` sabse naya ho par **us mahine ke pehle din** ke baad ka na ho.
3. `last` kisi mahine ko beech mein kaat de, to us mahine ke `paise * days / length` lagte hain: `days` kiraye ke din hain, `last` samet, aur `length` poore mahine mein jitne din hote. Poore paise tak round karo; theek aadha upar jaata hai.

**Ek list return karo jisme har mahine ka ek dict ho, kram se:** `from`, `to` (us mahine mein kiraye ka aakhri din) aur `paise`.
