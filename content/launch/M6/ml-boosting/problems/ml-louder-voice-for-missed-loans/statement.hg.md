Ek loan desk ke paas `T` simple rules hain. `n` purane loans mein se har ek ke liye rule `+1` (paisa wapas aayega) ya `-1` (nahi aayega) bolta hai. Sahi jawab pata hain. Desk rules ko diye gaye order mein ek ek karke leta hai. Har rule ke baad, jin loans par wo galat tha, unka weight badh jaata hai, taaki agla rule zyada unhi par parkha jaaye.

Shuru mein har loan ka weight $w_i = 1/n$ hai. Har round mein, rule ke jawab $h_i$ aur sach $y_i$ ke liye:

1. Rule ka **error** $e$ un loans ke weights ka sum hai jin par wo galat tha. Agar $e$ `0.000001` se kam ho to `0.000001` lo; `0.999999` se zyada ho to `0.999999` lo.
2. Rule ki **voice** $a = \frac{1}{2} \log \frac{1 - e}{e}$ hai (natural log). Jo rule zyada galat ho, uski voice negative hoti hai.
3. Har weight $w_i \cdot \exp(-a \cdot y_i \cdot h_i)$ ban jaata hai, phir sab weights ko unke sum se divide karte hain.

Aakhri round ke baad, ek loan ka score sab rules par voice guna jawab ka sum hai. Final jawab `+1` hai jab score kam se kam `-0.000000001` ho, isliye zero score par `+1` milta hai; warna `-1`.

**`loud_rounds(y, answers)` likho.** `y` ka shape `(n,)` hai aur `answers` ka `(T, n)`, har row ek rule; dono mein whole numbers hain. `T` voices, aakhri round ke baad ke `n` weights (inka sum 1 hai), aur `n` final jawab return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
