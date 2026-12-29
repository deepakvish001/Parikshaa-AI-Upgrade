Ek bahut bade postfix formula ka value modulo `m` nikaalo.

Formula `n` tokens ki list hai: whole numbers, `+`, `*` aur `^` (power). Left se right stack ke saath padho:

- number push hota hai;
- operation upar ka value `y`, phir agla `x` nikaalta hai, aur `x + y`, `x * y` ya `x^y` push karta hai.

Aakhir me ek value bachti hai: formula ka value. Wo itna bada ho sakta hai ki likha na ja sake.

**Formula ka value modulo `m` nikaalo.** Saare steps exact whole numbers par hote hain; sirf final result reduce hota hai.

Function `almanacValue(m, tokens)` likho (Python aur C me: `almanac_value`) jo ye remainder lautaye.
