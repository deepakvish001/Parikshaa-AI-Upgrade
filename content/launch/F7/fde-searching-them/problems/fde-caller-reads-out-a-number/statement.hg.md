Gaon ke offices haath mein chitthi lekar helpline ko call karte hain: "PEN 14 of 2026 mein kya likha hai?" Search number ko aam words samajhta hai aur PEN/41/26 ya PEN/14/25 dikha deta hai, jo dikhne mein milte hain par kehte kuch aur hain. Galat circular na milne se bhi bura hai. Numbers ko baaki har search se pehle, **exactly** dhoondhna hai.

Circular ka saaf number `PEN/14/26` hai: office ka short name, serial number, saal ke do digits. Log ise kai tarah se likhte hain. Text mein number is kram mein hota hai:

1. `offices` mein se ek short name, bade ya chhote letters mein;
2. ek ya zyada separators: space, `/`, `-` ya `.`;
3. serial number, 1 se 4 digits; aage ke zeros ka koi matlab nahi;
4. ek ya zyada separators;
5. saal, do digits mein (`26`), ya chaar digits mein jo `20` se shuru hon (`2026`).

Short name se theek pehle ya saal ke theek baad koi letter ya digit nahi hona chahiye.

**`by_number(question, circulars, offices)` likho.** Har circular ek dict hai jisme `number` (hamesha saaf) aur `text` hain. Chaar lists wala dict return karo:

- `asked`: question ke numbers, saaf roop mein, pehli baar aane ke kram mein, har ek ek baar;
- `own`: wo asked numbers jo kisi circular ka `number` hain, `asked` ke kram mein;
- `mentions`: un **doosre** circulars ke numbers jinke `text` mein kam se kam ek asked number hai, `circulars` ke kram mein;
- `unknown`: wo asked numbers jo `own` mein nahi, `asked` ke kram mein.

Sirf milta julta number kabhi mat dikhao. Function ke aas paas ka program cases padhta hai aur tumhara dict print karta hai.
