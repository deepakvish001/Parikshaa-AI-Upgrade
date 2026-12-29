Dawa dukaanon ki ek chain apni saari dukaanon ke liye glucose powder ek saath khareedti hai. Suppliers ne chat par daam bheje, har ek ne apne units mein: `500 g` ka `₹62.50`, `1.5Kgs` ka `Rs 190`, `250gm` ka `3100 paise`. Khareedne wale ne aankh se milaya aur galat supplier ko order de diya.

**`best_quote(quotes)` likho.** Har quote ek dict hai jisme `supplier`, `pack` aur `price` hain. Ek dict return karo: `supplier`, jiska powder **per kilogram** sabse sasta hai, aur `paise_per_kg`, yaani wo daam paise mein.

- Pack ek number aur ek unit hai, beech mein space ho ya na ho. Unit grams ke liye `g`, `gm`, `gms`, `gram` ya `grams` hai, aur kilograms ke liye `kg` ya `kgs`, bade ya chhote letters mein. Grams poore number hote hain. Kilograms mein dot ke baad teen digits tak ho sakte hain.
- Price `₹` ya `Rs` aur phir rupees hai, dot ke baad do digits tak, ya ek poora number aur phir `paise`. Beech mein spaces ho sakte hain, aur bade letters se fark nahi padta.
- **Exact** daam milao. Do bilkul barabar hon to list mein jo quote pehle hai use lo.
- Round sirf wo number karo jo return hota hai: sabse paas ke paisa tak, aur aadha paisa upar jaata hai.
