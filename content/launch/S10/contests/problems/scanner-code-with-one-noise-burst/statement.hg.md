Sorting belt ke upar laga scanner ek lambi reading `t` likhta hai. Usme `m` letters ka parcel code `p` aana chahiye, par kabhi kabhi **code ke beech me** scanner par shor aa jaata hai.

Substring `t[a..b]` **noisy read** hai agar wo `p` se aise ban sake: `p` ko pehle hisse aur aakhri hisse me kaato, **dono khaali nahi**, aur unke beech `g` letters ka shor daalo, jahan `1 ≤ g ≤ G`. Shor me koi bhi letters ho sakte hain.

**Positions ke aise jodon `(a, b)` ko gino jinke liye `t[a..b]` noisy read hai.** Ek substring ek hi baar gina jaata hai, chahe kai cuts use samjha dein. Alag positions par same strings alag gine jaate hain.

Function `countNoisy(t, p, G)` likho (Python aur C me: `count_noisy`) jo ye ginti lautaye.
