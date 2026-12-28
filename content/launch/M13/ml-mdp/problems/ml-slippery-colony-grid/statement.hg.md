Ek delivery robot colony mein chalna seekh raha hai. Uska learning program map nahi padhta, use do tables chahiye: `P`, move kahan le ja sakta hai, aur `R`, move average mein kitna deta hai. Tum dono ko map se banaoge.

Map ka har akshar ek cell hai: `.` road hai, `#` deewar, `H` robot ka ghar aur `D` khula naala. **States** wo saare cells hain jo deewar nahi hain, 0 se numbered, row by row, har row baayein se daayein. **Moves** hain 0 upar, 1 daayein, 2 neeche, 3 baayein.

Road geeli hai. Move jaata hai

- apni direction mein `1 - slip` chance se,
- us direction ke dono side mein se har ek par `slip / 2` chance se. Upar aur neeche ke liye side baayein aur daayein hain; baayein aur daayein ke liye upar aur neeche.

Robot sach mein jis direction mein jaata hai, agar wahan deewar hai ya map ke bahar hai, to robot wahin rehta hai jahan hai.

Har move `step` points deta hai. Agar wo `H` par khatam ho to `home` points aur milte hain, agar `D` par khatam ho to `drain` points aur milte hain (negative number matlab nuksaan). $R_{s,a}$ state $s$ mein move $a$ ka average pay hai, un sab jagahon par jahan wo le ja sakta hai.

Ghar par aur naale mein din khatam: aise cell se har move chance 1 se wahin rehta hai aur 0 deta hai.

**`build_world(rows, slip, step, home, drain)` likho.** `rows` barabar lambai ki strings ki list hai. `N` states ke saath `P` return karo jiski shape `(N, 4, N)` ho, jahan $P_{s,a,e}$ wo chance hai ki state $s$ mein move $a$ state $e$ par khatam ho, aur `R` jiski shape `(N, 4)` ho.

Function ke aas paas ka program maps padhta hai, kuch states aur moves poochhta hai, aur tumhari tables ki entries print karta hai.
