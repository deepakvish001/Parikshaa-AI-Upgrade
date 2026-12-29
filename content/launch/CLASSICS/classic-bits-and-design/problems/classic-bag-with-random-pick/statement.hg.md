**Operations ko kram se chalao aur har pick me mila code print karo.** Packets ek line me positions `0, 1, 2, ...` par hain, beech me koi khaali jagah nahi; har ek ka ek flavour code hai, aur kai ka code same ho sakta hai. Shuru me line khaali hai.

- `1 x`: code `x` ka naya packet line ke right end par rakha jaata hai.
- `2 x`: code `x` ke packets me se jo **sabse haal me add hua** tha wo bik jaata hai. Phir right end wala packet khaali position me aa jaata hai (agar bika packet right end par hi tha to kuch nahi hilta). Agar code `x` ka koi packet nahi hai, to kuch nahi hota.
- `3 r`: lucky pick. Random number `r` diya hai; position `r` wale packet ka code batao.

Jo packet hilta hai wo utna hi purana rehta hai: hilne se wo naya nahi ho jaata.

Function `shelf(ops)` likho jo pick hue codes kram se lautaye. Har operation constant time me karne ka lakshya rakho.
