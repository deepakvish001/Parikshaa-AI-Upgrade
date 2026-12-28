Ek hostel mess guess karta hai ki dinner ke baad kitne kilo khana phenka jaayega. Training table ki kuch rows galat type hui hain. Ek tool ko **har** training row ke liye batana hai ki agar wo row kabhi hoti hi nahi, to validation dinners ke error ka kya hota.

Model mein $d$ weights $w$ aur ek bias $b$ hai. Rows ke kisi set par model wo ek pair hai jo isse sabse chhota banaye:

$$\sum_{i} (x_i \cdot w + b - y_i)^2 + \lambda \|w\|^2$$

Yahan $x_i$ features ki ek row hai, $y_i$ uske kilo aur $\lambda > 0$ penalty `lam`. Bias par **koi** penalty nahi hai. Validation loss validation rows par $(x \cdot w + b - y)^2$ ka mean hai. Maan lo $E$ us model ka validation loss hai jo saari $n$ rows par fit hua, aur $E_{-i}$ us model ka jo baaki $n - 1$ rows par usi $\lambda$ ke saath fit hua.

**`row_effects(X, y, Xv, yv, lam)` ko** teen cheezein return **karni chahiye**:

- `loss`: number $E$;
- `worst`: wo row number, 0 se ginte hue, jise hataane par $E_{-i}$ **sabse kam** ho, chahe wo $E$ se upar ho. Jin rows ka $E_{-i}$ sabse kam wale se zyada se zyada `0.000001` upar hai, wo sab barabar maani jaati hain; unmein sabse chhota row number jeetta hai;
- `effects`: saare $n$ numbers $E_{-i} - E$, row ke order mein.

`X` ka shape `(n, d)` hai aur `Xv` ka `(m, d)`. Effects wo **exact** badlaav hain jo naya fit dikhata, andaaza nahi. Rows itni zyada hain ki har ek ke liye poori table dobara padh kar naya fit nahi kar sakte. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** `loss` sahi hai. Badi table ke ek aam dinner ka effect naye fit ke kareeb hota hai. Jo dinner baaki sab se alag ho, jaise 600 plates ki daawat, uske liye tool bahut kam batata hai, aur kabhi kabhi sign bhi galat. Chhoti tables mein zyada tar effects galat hote hain, aur kabhi kabhi galat row par ilzaam aata hai.

Program chalta hai. **Galti dhoondo aur `row_effects` ko theek karo.**
