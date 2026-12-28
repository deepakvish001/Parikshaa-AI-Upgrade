Phone har naye SMS ko 0 se 100 tak importance deta hai, uske paas ke purane messages dekh kar. Message `d` ginti ki ek row hai (digits, links, capital letters wagairah). Is baar kitne purane messages se poochna hai ye tay nahi hai: distance `r` ke andar wala **har** purana message bolta hai.

Naye message $q$ ke liye $N(q)$ wo purane messages $x_i$ hain jinki Euclidean distance $r$ ya usse kam hai:

$$\sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2} \le r$$

Jo message theek $r$ distance par hai wo andar hai. $q$ ka jawab hai ki aise kitne hain, aur unki importance $y_i$ ka mean:

$$\hat y(q) = \frac{1}{|N(q)|} \sum_{i \in N(q)} y_i$$

Agar andar koi nahi hai, to ye message pehle dekhe kisi message jaisa nahi: ginti `0` hai aur mean ki jagah `-1`.

**`ask_within(X, y, Q, r)` likho.** `X` shape `(n, d)` ka integer array hai, purane messages; `y` length `n` ka integer array; `Q` shape `(m, d)` ka integer array, naye messages; aur `r` ek poora number. Length `m` ke do arrays return karo: ginti aur mean. Inputs ko mat badalna.

Sabse bade test mein naye aur purane message ke 80 million pairs hain. Har pair ka number ek hi samay memory mein mat rakhna.
