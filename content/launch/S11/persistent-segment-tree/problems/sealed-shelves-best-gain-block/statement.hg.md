State Archive purane hisaab `n` shelves par ek line me rakhta hai. Shelf `i` par **kamai** `g[i]` rupaye likhi hai, jo nuksaan hone par negative hai. Uski seal saal `y[i]` me khulti hai: saal `Y` me shelf **khuli** hai jab `y[i] ≤ Y`.

Ek itihaaskar ek **block** copy kar sakta hai: ek ya zyada lagataar shelves, sab khuli. Sealed shelf ko kood kar paar nahi kar sakte, to block me wo kabhi nahi hoti.

Tumse `q` alag sawaal `l r Y` pooche jaate hain.

**Har sawaal ke liye saal `Y` me shelves `l..r` ke andar ke kisi block ki sabse badi total kamai batao.** Block me kam se kam ek shelf honi chahiye, to jawab negative ho sakta hai. Agar `l..r` me koi shelf khuli nahi, to `NONE` batao.

Function `bestBlock(n, g, y, q, l, r, year)` likho (Python aur C me: `best_block`) jo har sawaal ke liye jodi `(ok, best)` lautaye: kisi shelf ke khule hone par `ok` `1` hai aur `best` jawab hai; warna jodi `(0, 0)` hai.
