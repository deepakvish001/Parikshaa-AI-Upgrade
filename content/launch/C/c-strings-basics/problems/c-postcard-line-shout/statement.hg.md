Railway station ka post box greeting postcards sirf capital letters mein leta hai. Postcard ki har line `fgets` se padhi jaati hai, jo **line ke ant ka new line character `'\n'` rakh leta hai**, agar wo ho.

**Function `void shout(char *line)` likho.** Ye string ko hi badalta hai:
- agar aakhri character `'\n'` hai to use hata deta hai;
- har small letter `a` se `z` capital ban jaata hai.

Baaki sab characters, spaces bhi, jaise the waise rehte hain. Function ke aas paas ka program likha hua hai: wo lines padhta hai aur har ek ko `[` aur `]` ke beech print karta hai, taaki string mein bacha new line saaf dikhe.
