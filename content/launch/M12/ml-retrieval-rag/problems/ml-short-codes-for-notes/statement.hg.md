Chhote codes use karke har sawaal ke `k` sabse paas ke notes dhundho, aur kam se kam poore vectors kholo. Saari dooriyan seedhi (straight-line) dooriyan hain.

**`open_few(notes, books, queries, k)` likho.** `notes` ka shape `(n, d)`, `books` ka `(m, c, s)`, `queries` ka `(q, d)` hai.

**Codes.** Length `d = m · s` ka vector order mein length `s` ke `m` hisson mein katta hai. Hisse `j` ke `c` code words hain, `books[j]`. Note ka code har hisse ka sabse paas wala code word batata hai (barabar doori: chhota index). Chune hue words ko saath jodne se note ka **stand-in** banta hai, length `d`. Note ka `gap` note aur stand-in ke beech ki doori hai.

**Ek sawaal.** `reach` sawaal aur note ke stand-in ke beech ki doori hai. Note ka **floor** wo sabse chhoti asli doori hai jo uske `reach` aur `gap` ke saath mumkin hai. Har floor ko 9 decimals tak round karo.

Notes ek-ek karke kholo, sabse chhota floor pehle (barabar floor: chhota id). Kholne par asli doori milti hai. Kisi note se pehle ruk jao agar `k` ya zyada notes khul chuke hain aur uska floor ab tak ki `k`-vi sabse chhoti asli doori plus `1e-9` se bada hai. Notes khatam hon tab bhi ruko.

**Har sawaal ke liye ek pair wali list return karo**: khole gaye notes ki ginti, aur `k` pairs `(id, far)` ki list, jahan `far` squared asli doori hai. Ye khule notes mein se `k` sabse paas wale hain, paas wala pehle; barabar doori: chhota id pehle. Inputs ko mat badalna.
