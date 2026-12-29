Ek crane rental company lambe contract ka bill mahine se banati hai, aur mahina contract ke din se shuru hota hai, 1 tareekh se nahi. Singapore ke ek builder ne 30 January se crane li. Wo March ka invoice wapas bhejta hai: "Mera mahina 30 ko shuru hota hai. February ke baad se tum 28 ko shuru kar rahe ho!" Accountant tumhe kaagaz wale contract ke rule deta hai.

**Mahina kab shuru hota hai.** Pehla mahina `start` par shuru hota hai. Har agla mahina `start` se ek aur calendar month baad:

- `start` apne mahine ka aakhri din ho, to contract ka har mahina kisi mahine ke aakhri din shuru hota hai: 30 April, 31 May, 30 June.
- Warna wo `start` wale hi din number par shuru hota hai; jis mahine mein utne din na hon, uske aakhri din: 30 January, 28 February, 30 March.

Contract ka mahina agle mahine ke shuru hone se ek din pehle khatam hota hai.

**Kitna lagta hai.** `rates` dicts ki list hai: `from` (date) aur `paise` (poore mahine ke), kisi khaas kram mein nahi. Mahine par wo rate lagta hai jiska `from` sabse naya ho par **us mahine ke pehle din** ke baad ka na ho; naya rate shuru ho chuke mahine ko kabhi nahi badalta.

**Ant.** `last` kiraye ka aakhri din hai. Agar wo kisi mahine ko beech mein kaat de, to us mahine ke `paise * days / length` lagte hain, jahan `days` kiraye ke din hain, aakhri din samet, aur `length` poore mahine mein jitne din hote. Poore paise tak round karo; theek aadha upar jaata hai.

**`rent_bills(start, last, rates)` likho.** Saari dates `2026-01-30` jaise text hain. Har mahine ke liye ek dict return karo, kram se: `from`, `to` (us mahine mein kiraye ka aakhri din) aur `paise`.
