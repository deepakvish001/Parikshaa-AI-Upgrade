Ek nadi ke port me `n` junctions hain jo two-way galiyon se jude hain. Ghaat, jahan lohe ki rod utarti hai, junction `1` hai. Har junction tak ghaat se pahuncha ja sakta hai.

Ek porter ek rod lohar tak le jaata hai. Wo ghaat se rod **left** kandhe par rakh kar chalta hai. Har gali chalne ke baad uske ant par wo rod doosre kandhe par le leta hai. Galiyan bheed wali hain, isliye uska route **ek junction se do baar kabhi nahi guzar sakta**. Aisa koi bhi route wo chun sakta hai, lamba ya chhota.

**Har junction ke liye batao ki wahan pahunchte waqt rod kis kandhe par ho sakti hai.** `L` likho agar har possible route left kandhe par khatam hota hai, `R` agar har route right kandhe par khatam hota hai, aur `B` agar route chun kar wo dono me se kisi bhi tarah pahunch sakta hai.

Ghaat tak ke route me koi gali nahi hai, to uska letter `L` hai.

Function `shoulders(n, m, a, b)` likho: gali `i`, `a[i]` aur `b[i]` ko jodti hai. Wo junctions `1` se `n` ke liye `n` letters ki string lautata hai.
