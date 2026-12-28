Ek studio model se purani photos theek karta hai. Model ko parakhne ke liye har photo ko $d$ numbers mein badla jaata hai. Ek dher mein asli photos hain, doosre mein model ki photos, aur dono dheron ka size alag ho sakta hai.

Har dher ko uske mean $\mu$ se, jo $d$ numbers ka vector hai, aur covariance $C$ se bataya jaata hai, jo **`ddof = 1`** wali $d \times d$ matrix hai (photos ki ginti minus 1 se divide). Dher 1 aur 2 ke liye distance ke do hisse hain:

$$\text{centre} = \|\mu_1 - \mu_2\|^2, \qquad \text{spread} = \text{tr}(C_1) + \text{tr}(C_2) - 2 \, \text{tr}\left((C_1 C_2)^{1/2}\right)$$

Yahan $\text{tr}$ diagonal ka sum hai, aur $(C_1 C_2)^{1/2}$ wo matrix $R$ hai jisme $R R = C_1 C_2$ ho aur jiske sabhi eigenvalues real aur kam se kam 0 hon. Ye sach mein matrix ka root hai, har entry ka alag root nahi.

**`pile_distance(A, B)` likho.** `A` ki shape `(n, d)` hai aur `B` ki `(m, d)`, har row mein ek photo. Teen floats return karo: centre wala hissa, spread wala hissa, aur dono ka sum. Inputs ko mat badalna.

Ek dher mein photos ki ginti row ke numbers se kam ho sakti hai, aur koi column constant ho sakta hai, isliye covariance ka invertible hona zaroori nahi.
