Guntur ka ek kisan mirchi ke patton ki photo leta hai. Phone ka app har photo dekh kar guess karta hai: `1` matlab beemar, `0` matlab swasth. Baad mein ek expert wahi patte dekh kar sach likhta hai, wo bhi `1` ya `0` mein.

Har patte ka ek sach aur ek guess hai, isliye wo **chaar dabbon** mein se ek mein girta hai:

| | guess 0 | guess 1 |
|---|---|---|
| **truth 0** | swasth, aur app ne yahi kaha | swasth, par app ne beemar kaha |
| **truth 1** | beemar, par app ne swasth kaha | beemar, aur app ne yahi kaha |

Ginti ki is table ko **confusion matrix** kehte hain. Isse pata chalta hai ki app kitni baar galat hai, aur kis tarah se galat hai.

**`leaf_table(truth, guess)` likho.** Dono inputs 0 aur 1 ke 1-D NumPy arrays hain, barabar lambai ke. 2 rows aur 2 columns ki table return karo, poore numbers mein. Row sach hai aur column guess hai. Jis dabbe mein koi patta nahi, usme 0 hoga.

Teen chhote tools kaafi hain:

- `a == 1` array `a` ki har value dekhta hai aur har ek ke liye `True` ya `False` deta hai. Aise array ko mask kehte hain.
- `p & q` do masks ko jodta hai. Ye wahin `True` hai jahan dono `True` hain. Har comparison ko brackets mein rakho: `(a == 1) & (b == 0)`.
- `mask.sum()` saare `True` ginta hai, kyunki `True` 1 gina jaata hai aur `False` 0.

Function ke aas paas ka program cases padhta hai aur tables print karta hai.
