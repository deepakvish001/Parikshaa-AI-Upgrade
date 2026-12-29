Least-squares rent line ki har row ke liye nikaalo ki wo row line ko kitna kheenchti hai aur uske bina line use kitna galat batati.

Line mein starting weight aur `d` features hain: $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$, weights aise ki $\sum_i (y_i - \hat{y}_i)^2$ sabse chhota ho. Row $i$ ke liye:

- **Pull** (leverage) $h_i$: sirf is row ka rent $y_i$ 1 badhao aur dobara fit karo. Usi row ka prediction $\hat{y}_i$ jitna upar jaaye wo $h_i$ hai. Ye hamesha 0 se 1 tak hota hai.
- **Honest miss** $m_i$: row $i$ ko **chhodkar** saari rows par line fit karo, usse row $i$ predict karo, aur $m_i = y_i - \text{that prediction}$ lo.

$h_i$ $1 - 10^{-9}$ se upar ho to row $i$ ke bina baaki rows line tay nahi kar sakti. Tab hamare rule se honest miss `0` hai.

**`pull_and_miss(X, y)` likho.** `X` ka shape `(n, d)` hai, ones ka column nahi; `y` ka `(n,)`. `n` lambai ke **do arrays return karo**: pulls aur honest misses. Saari rows milkar line hamesha theek ek tarike se tay karti hain. Inputs mat badalna.

12,000 rows par 12,000 lines fit karne ka time nahi, aur 12,000 by 12,000 numbers ki table ki jagah nahi.
