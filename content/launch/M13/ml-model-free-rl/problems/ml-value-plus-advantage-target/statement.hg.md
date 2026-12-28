Hamare board game **Jungle Lane** mein player ke paas `A` jaanwar hain aur har turn mein wo ek ko chalata hai; kuch blocked ho sakte hain. Ek network board dekh kar `1 + A` numbers deta hai: board ki value $v$, aur har jaanwar ka advantage $a_j$, yaani ise chalana aam se kitna behtar hai.

**Do hisson se scores.** Maano $L$ un jaanwaron ka set hai jo chal sakte hain aur $|L|$ unki ginti. Jaanwar $j$ ko chalane ka score hai

$$q_j = v + a_j - \frac{1}{|L|} \sum_{i \in L} a_i$$

Blocked jaanwar mean mein nahi aate aur kabhi chune nahi jaate.

Do networks hain: **online**, jo seekhta hai, aur **target**, uski purani copy jo dheere badalti hai. Batch mein `B` yaad rakhe hue turns hain. Har ek ke liye hamare paas board `now` ka online output hai, jo jaanwar chalaya gaya wo `act` (kabhi blocked nahi), points $r$, ek flag, aur **agle** board ke liye dono networks ke outputs.

**Target.**

1. Agle board par online network chunta hai: $b$ wo jaanwar hai jo $L$ mein hai aur jiska online score wahan sabse bada hai. Barabar ho to sabse chhota number.
2. Target network us choice ki value deta hai: $y = r + \gamma \, q^{\text{target}}_b$.

Flag batata hai turn kaise khatam hua. `0`: game chal raha hai. `1`: game khatam, isliye $y = r$; agle board ka koi matlab nahi aur wahan har jaanwar blocked ho sakta hai. `2`: sirf ghadi ka time khatam hua aur record yahin ruk gaya; board ka aage abhi baaki tha, isliye $y$ waise hi banta hai jaise `0` mein.

**Loss.** Board `now` par $d = q^{\text{online}}_{act} - y$ ke saath, ek turn ki cost hai

- $\frac{1}{2} d^2$ agar $|d| \le \kappa$,
- $\kappa \, (|d| - \frac{1}{2} \kappa)$ warna.

Loss `B` turns ka mean hai.

**`learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa)` likho.** `now`, `online_next` aur `target_next` ka shape `(B, 1 + A)` hai, column 0 mein $v$; `can` aur `can_next` ka shape `(B, A)` hai, chal sakne wale jaanwar ke liye 1 aur blocked ke liye 0; `act`, `points` aur `flag` ki length `B` hai. Loss, `B` targets ka array, aur `now` ke hisaab se loss ka gradient return karo, shape `(B, 1 + A)`. Targets ko fixed numbers maano. Inputs ko mat badalna.
