Text map se slippery grid world ki transition table `P` aur expected reward table `R` banao.

**`build_world(rows, slip, step, home, drain)` likho.** `rows` barabar lambai wali strings ki list hai: `.` sadak, `#` deewar, `H` ghar, `D` khula naala. **States** saare bina-deewar cells hain, 0 se row-row, baayein se daayein numbered. **Moves**: 0 upar, 1 daayein, 2 neeche, 3 baayein.

Move jaata hai:

- apni disha mein chance `1 - slip` se;
- dono side mein se har ek mein chance `slip / 2` se (upar aur neeche ke liye: baayein-daayein; baayein-daayein ke liye: upar-neeche).

Asli disha wala cell deewar ho ya map ke bahar, to robot wahin rehta hai.

Har move `step` deta hai. `H` par khatam hone par `home` aur judta hai; `D` par `drain` (negative matlab nuksaan). $R_{s,a}$ state $s$ mein move $a$ ki saare outcomes par average kamai hai. Ghar ya naale se har move chance 1 se wahin rehta hai aur 0 deta hai.

**`N` states ke liye `P`, shape `(N, 4, N)`** ($P_{s,a,e}$ = state $s$ mein move $a$ ke $e$ par khatam hone ka chance), **aur `R`, shape `(N, 4)` return karo.**
