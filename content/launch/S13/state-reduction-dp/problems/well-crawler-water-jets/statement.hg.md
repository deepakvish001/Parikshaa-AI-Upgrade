Ek crawler gehre kuen ki jaanch karta hai, jiske levels `1` se `m` tak hain. Minute `0` par wo level `start` par khada hai. Jaanch `t` minutes chalti hai. Minute `i` par (`1` se `t` tak) paani ki dhaar kuch pata levels par lagti hai, aur us minute par crawler aise level par nahi hona chahiye. Baaki samay ye levels safe hain.

Do padosi minutes ke beech, yaani minute `0` aur minute `1` ke beech bhi, inme se theek ek cheez hoti hai:

- Crawler wahin rehta hai, ya ek level upar ya neeche jaata hai. Ye free hai. Wo levels `1` se `m` ke bahar kabhi nahi jaata.
- Crane use rassi se kuen ke kisi bhi level par kheench deti hai. Ye ek **haul** hai.

Sirf har poore minute wala level matter karta hai. Raaste me kya hai, usse farak nahi padta.

**Sabse kam hauls batao jinse crawler `1` se `t` tak har minute par sookha rahe.** Agar koi plan use sookha nahi rakh sakta, to jawab `-1` hai.

Function `fewestHauls(m, start, jets)` likho (Python aur C me: `fewest_hauls`), jahan `jets[i]` me ek minute ke hit levels badhte order me hain.
