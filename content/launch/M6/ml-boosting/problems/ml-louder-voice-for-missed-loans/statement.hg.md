Diye gaye `T` rules par AdaBoost chalao, ek-ek karke kram mein. `n` purane loans mein se har ek ke liye rule `+1` ya `-1` bolta hai, aur asli jawab pata hain.

Shuru mein har loan ka weight $w_i = 1/n$. Har round mein, rule ke jawab $h_i$ aur sach $y_i$ ke liye:

1. **Error** $e$ un loans ke weights ka jod hai jo rule ne galat kiye. `0.000001` se neeche ho to `0.000001`; `0.999999` se upar ho to `0.999999` lo.
2. **Voice** $a = \frac{1}{2} \log \frac{1 - e}{e}$ (natural log). Zyada tar galat rule ke liye negative.
3. Har weight $w_i \cdot \exp(-a \cdot y_i \cdot h_i)$ banta hai, phir sab apne jod se bhaag hote hain.

Aakhri round ke baad loan ka score voice guna jawab ka jod hai. Score kam se kam `-0.000000001` ho to final jawab `+1` (isliye zero par `+1`), warna `-1`.

**`loud_rounds(y, answers)` likho.** `y` ka shape `(n,)`, `answers` ka `(T, n)`, har rule ki ek row; poore numbers. **`T` voices, aakhri round ke baad ke `n` weights** (jod 1) **aur `n` final jawab return karo**. Inputs mat badalna.
