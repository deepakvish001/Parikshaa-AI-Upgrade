Word list rakhne ki jagah chat words ko hashing se `B` fixed boxes mein daalo.

Letters $c_1, \dots, c_m$ (ASCII numbers, `a` 97 hai) ke liye:

$$h_0 = 3000000019, \qquad h_j = (15485863 \cdot h_{j-1} + c_j) \bmod 2^{32}$$

$h = h_m$ lekar:

- **box** $= h \bmod B$ (0 se $B - 1$);
- **sign** $= -1$ agar $h \ge 2^{31}$, warna $+1$.

Word `a` ka hash 1795223494 hai, to `B = 5` par wo box 4 mein sign $+1$ ke saath jaata hai.

Chat mein word jitni baar aaye, uska sign us chat ki row ke uske box mein jodo.

**`fill_boxes(chats, B)` likho.** `chats` words ki lists ki list hai (bhai, bhaiii, …). Integer table `(len(chats), B)` aur **clashes** ki ginti return karo: poore case mein alag words ke wo pairs jo box share karte hain, sign kuch bhi ho. Clashes mein word ek hi baar gina jaata hai; ek box mein teen alag words matlab 3 pairs. Khaali chat ki row zeros.
