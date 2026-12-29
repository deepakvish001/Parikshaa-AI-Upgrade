Sabse achha tag sequence nikaalo jo BIO rule maane aur clerk ke haath se fix kiye gaye tags rakhe.

Hisson ke `c` types hain (bus, jagah, samay) aur fixed numbers wale `K = 2c + 1` tags:

- `0` `O` hai: shabd kisi hisse me nahi;
- `2x - 1` `B-x` hai: `x` type ka hissa shuru hota hai (`x` 1 se `c`);
- `2x` `I-x` hai: `x` type ka hissa jaari hai.

**Rule:** `I-x` sirf same type ke `B-x` ya `I-x` ke **theek baad** aa sakta hai. To wo pehle shabd ka tag kabhi nahi ho sakta. Padosiyon ki har doosri jodi allowed hai.

`locked[i]` shabd `i` ke liye fix kiya hua tag hai, ya `-1` agar khula hai. Fix tag rakhna hi hai, model kuch bhi soche.

Tags $y_0, \dots, y_{n-1}$ ki road ka total hai

$$S(y) = \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i)$$

jahan `move[a, b]` tag `a` ke theek baad tag `b` ka score hai, aur bada behtar hai.

**`best_allowed(emit, move, locked)` likho.** `emit` ki shape `(n, K)` hai, `move` ki `(K, K)`, `locked` `n` length ka integer array. Rule aur har fix tag maanne wali roads me se **sabse bada total aur uski road return karo** (tag numbers ka array).

- **Ties:** wo road lo jiska aakhri tag number sabse chhota hai; unme se wo jiska doosra aakhri tag sabse chhota; aur aise hi pehle shabd tak. Saare scores 0.25 ke multiples hain, isliye jod exact hain.
- **Kuch mumkin nahi:** clerk se bhi galti ho sakti hai. Koi road allowed na ho, to `None` aur wo sabse chhota `p` return karo jiske liye shabd `0` se `p` akele me hi koi allowed road nahi.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
