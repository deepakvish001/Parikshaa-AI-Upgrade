Question mein likhe circular numbers dhoondho, aur wo circulars jinka number yahi hai ya jinme yahi number likha hai.

Gaon ke offices helpline se poochte hain: "PEN 14 of 2026 mein kya likha hai?" Search PEN/41/26 ya PEN/14/25 dikha deta hai, jo bas dikhne mein milte hain. Galat circular na milne se bhi bura hai.

Circular ka saaf number `PEN/14/26` hai: office ka short name, serial number, saal ke do digits. Text mein wo is kram mein likha hota hai:

1. `offices` mein se ek short name, bade ya chhote letters mein;
2. ek ya zyada separators: space, `/`, `-` ya `.`;
3. serial number, 1 se 4 digits; aage ke zeros ka koi matlab nahi;
4. ek ya zyada separators;
5. saal, do digits mein (`26`), ya chaar digits mein jo `20` se shuru hon (`2026`).

Short name se theek pehle ya saal ke theek baad koi letter ya digit nahi hona chahiye.

**`by_number(question, circulars, offices)` likho.** Har circular ek dict hai jisme `number` (hamesha saaf) aur `text` hain. **Chaar lists wala dict return karo:**

- `asked`: question ke numbers, saaf roop mein, pehli baar aane ke kram mein, har ek ek baar;
- `own`: wo asked numbers jo kisi circular ka `number` hain, `asked` ke kram mein;
- `mentions`: un **doosre** circulars (jo `own` mein nahi) ke numbers jinke `text` mein kam se kam ek asked number hai, `circulars` ke kram mein;
- `unknown`: wo asked numbers jo `own` mein nahi, `asked` ke kram mein.
