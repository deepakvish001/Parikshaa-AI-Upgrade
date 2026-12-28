Weather office aise purane din dhoondhna chahta hai jo aaj jaise ho. Har din `D` readings ki ek row hai, har reading 0 se 1 ke beech scale ki hui. Zyada readings achhi lagti hain, par sabse paas ke din ka matlab tabhi hai jab wo baaki dinon se saaf zyada paas ho. Ise pehli `d` readings ke liye naapo, 1 se `D` tak **har** `d` par.

**1. Contrast.** Naye din $q$ ke liye $r_{\min}$ aur $r_{\max}$ uske sabse paas aur sabse door ke purane din ki Euclidean distances hain, sirf pehli $d$ readings lekar:

$$c_d(q) = \frac{r_{\max} - r_{\min}}{r_{\min}}$$

$d$ ka contrast naye dinon par $c_d(q)$ ka **mean** hai. Jis naye din ka $r_{\min} = 0$ ho, wo us $d$ ke mean se bahar rehta hai. Sab bahar ho jaayein to us $d$ ka contrast `-1` hai.

**2. Box side.** Agar purane din unit cube mein barabar bikhre hote, to unka $f$ hissa rakhne wale chhote cube ko $f$ volume chahiye hota. Uski side $s$ yahan se milti hai:

$$s^{d} = f$$

**`contrast_by_readings(X, Q, f)` likho.** `X` shape `(n, D)` ka float array hai, purane din; `Q` shape `(m, D)` ka, naye din; aur `f` step 2 ka hissa $f$. Length `D` ke do arrays return karo: `d = 1, 2, ..., D` ke liye contrast aur box side. Inputs ko mat badalna.

Har `d` ke liye distances shuru se dobara nikaalna bahut dheema hai.
