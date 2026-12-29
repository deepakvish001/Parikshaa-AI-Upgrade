Chaar branch wala **Inception** block chalao aur uske input tak gradient wapas le jao.

`x` ka shape $(N, C, H, W)$ hai. Chaaron branches `x` padhti hain aur size $H \times W$ rakhti hain:

1. kernels `K1`, 1 by 1;
2. kernels `K3`, 3 by 3, aas paas zeros ki ek ring;
3. kernels `K5`, 5 by 5, zeros ki do rings;
4. pehle har jagah ke aas paas **3 by 3 window ka maximum**, channel by channel, phir 1 by 1 kernels `KP`. Bahar ki jagahein window ka hissa nahi, to kabhi nahi jeetti.

Kernels ka shape (output channels, $C$, rows, columns) hai, palte nahi jaate, bias nahi. Har branch $\max(0, v)$ par khatam. Chaar results channels par 1, 2, 3, 4 order mein judte hain; branches ke output channels alag ho sakte hain.

`g` judi hui output ke hisaab se loss $L$ ka gradient hai.

**`four_eyes(x, K1, K3, K5, KP, g)` likho.** Judi output aur $\partial L / \partial x$ (`x` ke shape ka) return karo. Inputs ko mat badalna. $v = 0$ par $\max(0, v)$ ka slope 0 hai. Window maximum ek se zyada baar ho to row order mein **pehle** ko poora gradient milta hai.

`look(x, K)` taiyaar hai: odd size ke kernels size rakhte hue slide karta hai. Wapsi tum likho. Bade tests mein saare numbers par Python loops bahut slow hain. Saare numbers whole hain.
