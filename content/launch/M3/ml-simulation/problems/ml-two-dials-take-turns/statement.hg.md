Ek purane radio mein `d` dials hain. Saare dials ki ek setting ek vector $x$ hai. Jin settings par message saaf sunai deta hai, unki density is anupaat mein hai:

$$p(x) \propto \exp\left(-\frac{1}{2} (x - \mu)^\top L \, (x - \mu)\right)$$

Yahan $\mu$ sabse achhi setting hai aur $L$ **link table** hai, ek symmetric positive definite `d × d` matrix. Ye covariance matrix ka inverse hai.

`c` robots ke paas apna apna radio hai. Wo dials ghuma kar saaf settings mein ghoomte hain. Ek **round** mein robot dial 0 ghumata hai, phir dial 1, aur aise hi dial `d - 1` tak. Jab wo dial $j$ ghumata hai, to nayi value $x_j$ ki us distribution se aati hai jo **is pal us radio ke baaki saare dials ki jagah di hui hone par** banti hai. Is round mein jo dials ghoom chuke hain, wo apni nayi values par khade hain.

Wo distribution normal hai, jiska koi mean $m$ aur koi standard deviation $\sigma$ hai. Dono ko $\mu$ aur $L$ se nikaalo. Tab draw $m + \sigma z$ hai, jahan $z$ input se aata hai.

**`turn_dials(mu, L, x, z, skip)` likho.**

- `mu` ka shape `(d,)` hai, `L` ka shape `(d, d)` hai.
- `x` ka shape `(c, d)` hai: row `r` robot `r` ki shuruaati setting hai.
- `z` ka shape `(T, c, d)` hai: `z[i, r, j]` round `i`, robot `r`, dial `j` ka number hai.
- Pehle `skip` rounds khele jaate hain par gine nahi jaate, kyunki shuruaat kharab ho sakti hai.

Har gine hue round ke baad har robot ki setting likho. Isse $N = c \cdot (T - \text{skip})$ settings milti hain. Unka mean, shape `(d,)`, aur us mean ke aas paas unki covariance matrix, shape `(d, d)`, **$N$ se divide karke** return karo. Inputs ko mat badalna.
