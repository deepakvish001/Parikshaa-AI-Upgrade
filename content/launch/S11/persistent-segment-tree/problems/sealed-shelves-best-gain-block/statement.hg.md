`n` shelves ek line me hain; shelf `i` par kamai `g[i]` rupaye likhi hai (nuksaan ho to negative), aur saal `Y` me wo **khuli** hai jab `y[i] ≤ Y`. **Block** ek ya zyada lagataar shelves hain, sab khuli; sealed shelf ko kood kar paar nahi kar sakte.

**`q` sawaalon `l r Y` me se har ek ke liye, saal `Y` me shelves `l..r` ke andar ke kisi block ki sabse badi total kamai batao.** Block me kam se kam ek shelf hoti hai, to jawab negative ho sakta hai. Agar `l..r` me koi shelf khuli nahi, to `NONE` batao.

Function `bestBlock(n, g, y, q, l, r, year)` likho (Python aur C me: `best_block`) jo har sawaal ke liye jodi `(ok, best)` lautaye: kisi shelf ke khule hone par `ok` `1` hai aur `best` jawab hai; warna jodi `(0, 0)` hai.
