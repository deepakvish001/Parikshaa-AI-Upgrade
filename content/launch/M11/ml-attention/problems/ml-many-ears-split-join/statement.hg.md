Class ki charcha mein ek kaan ye pakad sakta hai ki aakhir mein kaun bola, doosra ye ki sawaal kisne poocha. Kai **heads** wali layer aise hi chalti hai: har head apne hisse ke numbers par ek chhoti si attention hai, aur ant mein saare heads ek hi notebook mein likhte hain.

`X` ka shape `(b, n, d)` hai: `b` charchaayein, har ek mein `n` words, har word ke `d` numbers. `heads` se `d` poora divide hota hai, aur har head ko $s = d / \text{heads}$ numbers milte hain. Ek charcha ke liye:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

Head $a$ (ginti 0 se) $Q$, $K$ aur $V$ ke `s` **paas-paas wale** columns $a \cdot s$ se $a \cdot s + s - 1$ ka maalik hai; inhe $Q^{(a)}$, $K^{(a)}$, $V^{(a)}$ kaho. Uske weights aur uska result:

$$A^{(a)} = \text{softmax}\left(\frac{Q^{(a)} K^{(a)\top}}{\sqrt{s}}\right) \qquad H^{(a)} = A^{(a)} V^{(a)}$$

Softmax har row ke saath chalta hai, isliye har listener ke weights ka jod 1 hai. Phir results ko saath-saath rakha jaata hai, head 0 sabse pehle, `d` columns wali table $H$ mein, aur output $H W_O$ hai. Chaaron matrices ka shape `(d, d)` hai. Koi mask nahi hai.

**`many_ears(X, WQ, WK, WV, WO, heads)` likho.** Do float arrays return karo: output, shape `(b, n, d)`, aur weights jinme **head ka axis pehle** hai, shape `(heads, b, n, n)`: jagah `[a, c, i, j]` batati hai ki charcha `c` ke head `a` mein listener `i` word `j` ko kitna sunta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
