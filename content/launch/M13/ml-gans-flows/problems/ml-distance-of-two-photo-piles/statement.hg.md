Asli photos aur model ki photos ke beech Frechet distance (FID wala) nikaalo; har photo $d$ numbers mein di gayi hai.

**`pile_distance(A, B)` likho.** `A` `(n, d)` aur `B` `(m, d)`, har row ek photo; dono size alag ho sakte hain.

Har dher ka mean $\mu$ aur $d \times d$ covariance $C$ hai, **`ddof = 1`** ke saath (photos ki ginti minus 1 se divide). Phir

$$\text{centre} = \|\mu_1 - \mu_2\|^2, \qquad \text{spread} = \text{tr}(C_1) + \text{tr}(C_2) - 2 \, \text{tr}\left((C_1 C_2)^{1/2}\right)$$

$\text{tr}$ diagonal ka jod hai. $(C_1 C_2)^{1/2}$ asli matrix root $R$ hai jiske liye $R R = C_1 C_2$ ho aur saare eigenvalues real aur kam se kam 0 hon; har entry ka root nahi.

**Teen floats return karo: centre part, spread part, aur dono ka jod.** Inputs ko mat badalna.

Kisi dher mein photos row ke numbers se kam ho sakti hain, aur koi column constant ho sakta hai, isliye covariance ka invertible hona zaroori nahi.
