Ek deep network $L$ blocks ka dher hai. Har block jo milta hai usme ek chhota badlaav jodta hai, isliye input ke paas ant tak ek seedhi sadak hai. Level karne wala step numbers ka size sambhalta hai. Wo branch ke **andar**, block ke kaam se pehle baith sakta hai, ya **sadak par**, badlaav judne ke baad. Tum wahi weights dono tarah chalate ho aur dekhte ho ki kya pahunchta hai.

Ek row $x$ mein $d$ numbers hain. Uska size aur uska level kiya hua roop hai

$$s(x) = \sqrt{\frac{1}{d} \sum_{j} x_j^2 + eps} \qquad \text{level}(x) = \frac{x}{s(x)}$$

Koi gain nahi hai aur mean nahi ghataya jaata. Block $l$ ke paas shape $(d, h)$ ka matrix $A_l$ aur shape $(h, d)$ ka matrix $B_l$ hai. Uski branch hai

$$f_l(x) = \max(0,\ x A_l)\, B_l$$

**Pehle.** $x_0 = x$ se shuru. $l = 1, \dots, L$ ke liye:

$$x_l = x_{l-1} + f_l(\text{level}(x_{l-1}))$$

aur aakhri block ke baad ek baar, jawab $\text{level}(x_L)$ hai.

**Baad mein.** $x_0 = x$ se shuru. $l = 1, \dots, L$ ke liye:

$$x_l = \text{level}(x_{l-1} + f_l(x_{l-1}))$$

aur jawab $x_L$ hai, ant mein aur kuch nahi.

**Input ka share.** Sirf seedhi sadak par chalo, saari branches ke bagal se: pehla $x$ har us levelling ke $1 / s$ se multiply hokar pahunchta hai jo **sadak par** baithi hai. "Pehle" mein wo sirf aakhri wali hai. "Baad mein" mein har block ki ek hai. Yahi product share hai, har row ka ek number.

**`run_both(x, first, second, eps)` likho.** `x` ka shape $(n, d)$ hai, `first` mein saare $A_l$ shape $(L, d, h)$ mein hain, `second` mein saare $B_l$ shape $(L, h, d)$ mein. Har row alag chalti hai. Chaar arrays return karo: "pehle" ka jawab $(n, d)$, "baad mein" ka jawab $(n, d)$, "pehle" ke shares $(n)$, "baad mein" ke shares $(n)$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
