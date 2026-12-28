Subtitles ko bina tode chhota karne ke liye program ko pata hona chahiye ki kaunsa shabd kis par **tika** hai: "old singer sang" mein "old", "singer" par tika hai aur "singer", "sang" par. Ek shabd hatao, to jo us par tika hai wo sab bhi jaayega.

Line ke shabdon ke number `1` se `n` hain. Har shabd theek ek **head** par tika hai: koi doosra shabd, ya root, jiska number `0` hai aur jo line ke baayein khada hai. Heads ka chunaav tab allowed hai jab

- theek **ek** shabd root par tika ho;
- kisi bhi shabd se heads ke peeche chalte jao to root par pahuncho, yaani koi loop na ho;
- koi do links ek doosre ko na kaatein. Har link ko line ke upar jagah `a` se jagah `b` tak ek arc maano, `a < b`, root ka link bhi. Do arcs `(a, b)` aur `(c, d)` tab kaatte hain jab `a < c < b < d`.

`score` ka shape `(n+1, n+1)` hai aur usme poore numbers hain: `score[h, m]` batata hai ki shabd `m` head `h` par kitna achha tikta hai. Column 0 aur diagonal ka koi matlab nahi: unmein jo bhi ho, unhe chhod do. Tree ka total hai

$$\sum_{m=1}^{n} \text{score}_{\text{head}(m),\, m}$$

**`best_tree(score)` likho.** Allowed tree ka sabse bada total aur shabdon `1` se `n` ke heads ki list return karo. Agar kai trees ka total sabse bada ho, to unmein se koi bhi chalega. `score` ko mat badalna.

`n` 500 tak ho sakta hai, isliye spans aur cuts par teen nested Python loops bahut dheeme hain. Function ke aas paas ka program cases padhta hai aur result print karta hai.
