Har claimed weight vector ke liye batao ki wo least squares solution hai ya nahi, aur nahi to ek weight badalne se kitna sudhar ho sakta hai.

`A` ki row $i$ me ek purane print ke measures hain, aur `y[i]` usme lagi ink. Weights $c$ andaaza $\sum_j A_{ij} c_j$ lagate hain. Unka **miss** hai

$$S(c) = \sum_i \left( y_i - \sum_j A_{ij} c_j \right)^2$$

Har claim ke liye:

- kya wo **sahi** hai: kisi bhi weights list ka miss usse chhota **nahi**?
- galat ho to: sirf **ek** weight ko kisi bhi value par badlein, baaki wahi, to miss kitna kam ho sakta hai? Sabse zyada madad wala weight lo. Ye girawat **saving** hai.

Kai alag claims saath sahi ho sakte hain, ya koi nahi.

**`check_claims(A, y, claims)` likho.** `A` `(m, n)` float array hai, `y` me `m` numbers, `claims` `(k, n)` array, har row ek claim.

**`right`, `k` True/False ka array, aur `saving`, `k` numbers ka array (sahi claim ke liye 0), return karo.**

Claims rounded hain, isliye claim sahi hai jab uska miss sabse chhote possible se $10^{-9} \cdot \sum_i y_i^2$ se kam upar ho. Koi test is limit ke paas nahi: sahi claims kam se kam 100 guna paas hain, aur galat ke liye saving bhi 100 guna se zyada badi hai.
