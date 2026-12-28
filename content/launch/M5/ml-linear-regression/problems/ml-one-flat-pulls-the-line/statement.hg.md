Ek housing society apne flats par rent ki line fit karti hai. Ek flat baaki sab se bahut bada hai. Line uske paas se guzarti hai, isliye uski galti chhoti dikhti hai. Par kya line wahan sach mein achhi hai, ya us flat ne line ko apni taraf kheench liya?

Line aam least squares hai, ek shuruaati weight aur `d` features ke saath: $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$, aur weights wo hain jo $\sum_i (y_i - \hat{y}_i)^2$ ko sabse chhota karte hain. Yahan $x_{ij}$ row $i$ ka feature $j$ hai, $w_j$ uska weight, $y_i$ us row ka rent aur $\hat{y}_i$ prediction. Har row $i$ ke liye do numbers nikalo.

- **Pull** $h_i$: sirf is row ka rent $y_i$ 1 se badhao aur dobara fit karo. Usi row ki prediction $\hat{y}_i$ jitni upar jaati hai, wahi $h_i$ hai. Ye hamesha 0 se 1 tak hota hai.
- **Honest miss** $m_i$: row $i$ ko **chhodkar** baaki sab rows par line fit karo, usse row $i$ ki prediction lo, aur $m_i = y_i - \text{wo prediction}$ lo.

Agar $h_i$, $1 - 10^{-9}$ se upar hai, to row $i$ ke bina baaki rows line tay nahi kar sakti. Tab hamare niyam se honest miss `0` hai.

**`pull_and_miss(X, y)` likho.** `X` ka shape `(n, d)` hai aur usme ones ka column nahi hai; `y` ka shape `(n,)` hai. `n` lambai ke do arrays return karo: pulls aur honest misses. Saari rows milkar line ko hamesha ek hi tarah se tay karti hain. Inputs ko mat badalna.

12,000 rows hon to 12,000 lines fit karne ka samay nahi hai, aur 12,000 by 12,000 numbers ki table ki jagah bhi nahi.
