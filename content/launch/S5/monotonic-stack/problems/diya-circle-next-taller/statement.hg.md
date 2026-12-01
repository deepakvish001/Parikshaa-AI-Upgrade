Diwali ki raat Saraswati hostel ki ladkiyan apni rangoli ke chaaron taraf `n` diye ek circle me rakhti hain. Diye **clockwise** `1` se `n` tak numbered hain, aur diya `n` ke baad phir diya `1` aata hai. Diya `i` ki lau ki height `h[i]` hai.

Meera ek diye se shuru karke clockwise chalti hai, har step me ek diya. Wo pehle us diye par rukti hai jiski lau shuru wale diye ki lau se **strictly lambi** ho. **Barabar** height ki lau nahi ginti.

**Har diye ke liye print karo ki Meera rukne se pehle kitne steps chalti hai.** Agar poore circle me koi diya lamba nahi hai, to wo bekaar me poora chakkar lagati hai: us diye ke liye `-1` print karo.

Jaise, heights `6 2 7 2 5 3` me, height `5` wale diye se wo `3` ke paas se guzarti hai, phir `6` par pahunchti hai (start ke paar, phir se diya 1): 2 steps.

Ek function `stepsToTaller(h)` likho (Python aur C me: `steps_to_taller`) jo har diye ka jawab lautaye. **Indices ka stack** use karo: har diye se dheere-dheere chalna tab bahut slow hai jab `n` `10^5` ho.
