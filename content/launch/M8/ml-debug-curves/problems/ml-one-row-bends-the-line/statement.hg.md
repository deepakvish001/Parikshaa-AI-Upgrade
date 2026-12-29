Us code mein **bug dhoondho** jo har training row ke liye batata hai ki ridge regression se wo row hata dein to validation error kitna badlega.

Model mein $d$ weights $w$ aur bias $b$ hai, wo jodi jo ise sabse chhota kare:

$$\sum_{i} (x_i \cdot w + b - y_i)^2 + \lambda \|w\|^2$$

$\lambda > 0$ penalty `lam` hai; bias par **koi** penalty nahi. Validation loss validation rows par $(x \cdot w + b - y)^2$ ka mean hai. $E$ saari $n$ rows par fit model ka loss hai, $E_{-i}$ baaki $n - 1$ rows par same $\lambda$ se fit ka.

**`row_effects(X, y, Xv, yv, lam)` ko** ye return karna chahiye:

- `loss`: $E$;
- `worst`: wo row number, 0 se, jise hatane se **sabse kam** $E_{-i}$ aaye, chahe $E$ se upar ho. Sabse kam ke `0.000001` ke andar wali rows tie hain; chhota row number jeetta hai;
- `effects`: saare $n$ numbers $E_{-i} - E$, row order mein.

`X` ka shape `(n, d)`, `Xv` ka `(m, d)`. Effects wahi **exact** badlav hain jo naya fit dikhata. Rows itni zyada hain ki har ek ke liye shuru se refit nahi kar sakte. Inputs ko mat badalna.

**Log kya dekhte hain.** `loss` sahi hai. Badi table mein aam row ka effect kaafi paas hai. Sabse alag row (600 plates wali daawat) ka effect bahut kam aata hai, kabhi ulte sign ke saath. Chhoti tables mein zyada tar effects galat hain, aur kabhi galat row ko dosh milta hai.

**Dhoondho kya galat hai aur `row_effects` theek karo.**
