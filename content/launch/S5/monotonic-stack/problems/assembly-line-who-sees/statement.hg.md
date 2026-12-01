Vidya Niketan school ki subah ki assembly me class 6 ke `n` students ek line me khade hain. Line left se right jaati hai, aur stage right wale sire par hai, to har student **right** ki taraf dekhta hai. Student `i` ki height `h[i]` hai.

Student `i` student `j` ko **dekh** sakta hai (jahan `j` `i` ke right me hai) agar unke beech khada har student un **dono se strictly chhota** ho. Do padosi hamesha ek doosre ko dekhte hain. Dono me se chhote wale ki **barabar** height ka student nazar rok deta hai.

Jaise, line `5 3 4 4 2 6` me pehli student (height `5`) `3` ko dekhti hai, phir pehle `4` ko (beech wala `3` dono se chhota hai), aur phir `6` ko (beech me sab `5` se chhote hain). Wo doosre `4` ko nahi dekhti: beech me pehla `4` khada hai, aur wo `4` se chhota nahi hai. To wo 3 students dekhti hai.

**Har student ke liye print karo ki wo right me kitne students dekh sakta hai.** Aakhri student kisi ko nahi dekhta: `0` print karo.

Ek function `countVisible(h)` likho (Python aur C me: `count_visible`) jo ginti lautaye. **Indices ka stack** use karo: har jodi check karna `10^5` students ke liye bahut slow hai.
