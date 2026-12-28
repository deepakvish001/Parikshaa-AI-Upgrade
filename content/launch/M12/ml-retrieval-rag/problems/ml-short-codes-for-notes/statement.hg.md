Ek college library ke paas itne notes hain ki tez memory mein nahi aate. Tez memory mein har note ka sirf ek chhota code rehta hai. Poore vectors ek dheeme store mein hain, aur unmein se ek ko **kholna** mehnga hai. Saare distances seedhi line wale aam distances hain.

**Codes.** `d = m · s` lambai ka vector kram se `s` lambai ke `m` parts mein kata jaata hai. Part `j` ki apni `c` code words ki list hai, `books[j]`. Note ka code har part ke liye us part ka sabse paas wala code word batata hai (distance barabar ho to chhota index). Chune hue words ko saath saath rakho to note ka **stand-in** milta hai, `d` lambai ka ek vector.

Har note ke liye tez memory mein code aur ek aur number hai, `gap`: note aur uske stand-in ke beech ka distance.

**Ek question.** Har note ke liye `reach` question aur us note ke stand-in ke beech ka distance hai. Sirf `reach` aur `gap` se asli distance pata nahi chalta. Par wo ek value se neeche nahi ho sakta. Note ka **floor** wo sabse chhota asli distance hai jo uske `reach` aur `gap` ke saath mumkin hai. Har floor ko 9 decimals tak round karo.

Ab notes ek ek karke kholo, sabse chhota floor pehle (floor barabar ho to chhoti id). Note kholne par question se uska asli distance milta hai. Kisi note se pehle ruk jao agar `k` ya zyada notes khul chuke hain aur uska floor ab tak ke `k`-th sabse chhote asli distance plus `1e-9` se bada hai. Koi note na bache tab bhi ruko.

**`open_few(notes, books, queries, k)` likho.** `notes` ka shape `(n, d)`, `books` ka shape `(m, c, s)`, `queries` ka shape `(q, d)` hai. Ek list return karo jisme har question ke liye ek entry ho: khole gaye notes ki ginti aur `k` pairs `(id, far)` ki list ka ek pair, jahan `far` asli distance ka square hai. Ye khole gaye notes mein se `k` sabse paas wale hain, sabse paas wala pehle; distance barabar ho to chhoti id pehle. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
