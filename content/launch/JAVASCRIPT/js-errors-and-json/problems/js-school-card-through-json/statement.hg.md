**Function `sendCard(card)` likho**, jo student card ko **JSON text** banaye aur bataye kya kho gaya. `card` ek plain object hai. Chaar fields wala object return karo:

- `text`: card ka JSON text, `JSON.stringify` se bina spaces ke.
- `dropped`: card ki wo keys jo `text` wapas padhne ke baad gayab hain, array mein.
- `nulled`: wo keys jinki value card mein `null` **nahi** thi par wapas padhne par `null` hai, array mein.
- `holes`: card ke **arrays ke andar** kitne items pehle `null` nahi the aur wapas padhne par `null` hain.

Keys ke dono arrays card ki keys ke order mein hote hain. Value number ho sakti hai (`NaN` ya `Infinity` bhi), string, boolean, `null`, `undefined`, function, ya aisi values ka array jiske andar aur array nahi. Program card banata hai aur tumhara answer print karta hai.
