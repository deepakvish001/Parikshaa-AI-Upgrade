Tum kai brokers se flats ke rent jama karte ho. Kuch sahi number dete hain, kuch badha kar batate hain. Har broker ko tum 0 se 100 tak ka **trust** dete ho, aur us broker ki har row utna hi wazan rakhti hai.

Row $i$ ka predicted rent $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$ hai, aur weights aise chune jaate hain ki ye sum sabse chhota ho:

$$\sum_i c_i \, (y_i - \hat{y}_i)^2$$

Yahan $y_i$ row ka rent hai, $x_{ij}$ uska feature $j$ hai, aur $c_i$ us row ke broker ka trust hai. Trust 2 ka asar row ko do baar likhne jaisa hai, aur trust 0 ka asar use hata dene jaisa. 0.25 jaisa trust bhi chalta hai.

**`trusted_fit(X, y, broker, trust)` likho.** `X` ka shape `(n, d)` hai aur usme ones ka column nahi hai. `y` ka shape `(n,)` hai. `broker` mein har row ke liye 0 se `b - 1` tak ka broker number hai, aur `trust` ka shape `(b,)` hai. Do arrays return karo:

- `d + 1` weights, sabse pehle $w_0$;
- har broker ke liye uski saari rows par $y_i - \hat{y}_i$ ka **seedha average**. Isme trust 0 wale brokers bhi hain: isse dikhta hai ki wo rent ko kitna khiskate hain. Jis broker ki koi row nahi, use `0` milta hai.

Inputs ko mat badalna. 0 se zyada trust wali rows weights ko hamesha ek hi tarah se tay karti hain.
