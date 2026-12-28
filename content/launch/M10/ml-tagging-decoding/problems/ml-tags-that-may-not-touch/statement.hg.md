Ek bus stand par model har boli gayi announcement ke hisse mark karta hai: bus, jagah, time. Hisson ke `c` types hain, aur `K = 2c + 1` tags hain jinke number tay hain:

- `0` hai `O`: word kisi hisse mein nahi;
- `2x - 1` hai `B-x`: type `x` ka hissa shuru (`x` 1 se `c` tak);
- `2x` hai `I-x`: type `x` ka hissa aage chal raha hai.

**Rule:** `I-x` sirf usi type ke `B-x` ya `I-x` ke **theek baad** aa sakta hai. Isliye ye pehle word ka tag kabhi nahi ho sakta. Padosiyon ki baaki har jodi chalegi.

Ek clerk ne kuch words haath se bhi check kiye hain. `locked[i]` wo tag hai jo usne word `i` ke liye tay kiya, ya `-1` agar khula chhoda. Tay kiya hua tag rakhna hi hai, model kuch bhi soche.

Model scores deta hai, bada behtar hai. Tags ke raaste $y_0, \dots, y_{n-1}$ ka total hai

$$S(y) = \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i)$$

jahan `move[a, b]` tag `a` ke theek baad tag `b` ka score hai.

**`best_allowed(emit, move, locked)` likho.** `emit` ki shape `(n, K)`, `move` ki shape `(K, K)`, aur `locked` length `n` ka integer array hai. Jo raaste rule aur har tay tag ko maante hain, unmein se sabse bada total aur uska raasta (tag numbers ka array) return karo.

- **Ties:** wo raasta lo jiska aakhri tag number sabse chhota ho; unmein se wo jiska uske pehle wala tag sabse chhota ho; aise hi pehle word tak. Saare scores 0.25 ke multiple hain, isliye sums exact hain.
- **Kuch bhi mumkin nahi:** clerk se bhi galti ho sakti hai. Agar koi raasta allowed nahi, to `None` aur sabse chhota `p` return karo jiske liye sirf words `0` se `p` ka bhi koi allowed raasta nahi.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
