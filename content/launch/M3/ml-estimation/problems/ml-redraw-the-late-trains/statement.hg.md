Ek student ne note kiya ki `n` trains kitni late aayin. List ki beech wali value nikalna aasan hai, par trains ka doosra set hota to wo kitni khisak sakti thi? Uske paas doosra set nahi hai, isliye wo apni hi list se dobara nikalti hai: list se `n` picks, har pick `n` jagahon mein se koi bhi ho sakti hai, yaani ek train do baar aa sakti hai ya bilkul nahi. Wo ye `b` baar karti hai aur har redraw ka median leti hai.

Sabke jawab ek jaise hon, isliye jagahein **theek isi** call se aani chahiye:

`np.random.default_rng(seed).integers(0, n, size=(b, n))`

Iski row `r` mein redraw `r` ki `n` jagahein hain (0 se).

**`redraw_median(late, b, seed, level)` likho.** `late` length `n` ka 1-D float array hai. Chaar numbers return karo:

1. khud `late` ka median;
2. `b` redrawn medians ka standard deviation, divisor `b - 1` ke saath;
3. aur 4. us range ka neeche aur upar ka sira jo redrawn medians ka beech wala `level` percent rakhti hai.

Ginti even ho to median beech ki do values ka mean hai. Range ke liye redrawn medians ko sort karo: $m_0 \le m_1 \le \dots \le m_{b-1}$. Sire shares $q = \frac{100 - \text{level}}{200}$ aur $1 - q$ wali values hain. Share $q$ ki value jagah $h = q \cdot (b - 1)$ par hai; $h$ poora number na ho to uske do padosiyon ke beech seedhi line par chalo. Inputs ko mat badalna.
