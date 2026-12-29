**Kam se kam kitne hauls me crawler `1` se `t` tak har minute sookha reh sakta hai, batao, ya `-1`.** Well me levels `1` se `m` hain. Minute `0` par crawler `start` par. Minute `i` par kuch pata levels par jets lagte hain, tab wahan nahi hona chahiye; warna safe.

Padosi minutes ke beech (`0` aur `1` bhi) theek ek:

- wahin rahe ya ek level upar-neeche, free, `1` se `m` ke andar;
- crane kisi bhi level par kheenche: ek **haul**.

Sirf har poore minute ka level matter karta hai.

`fewestHauls(m, start, jets)` likho (Python aur C me: `fewest_hauls`), jahan `jets[i]` me ek minute ke hit levels badhte kram me hain.
