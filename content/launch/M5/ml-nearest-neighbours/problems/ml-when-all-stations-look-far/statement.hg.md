Pehli `d` readings se naapo ki sabse paas wala purana din kitna saaf alag dikhta hai, 1 se `D` tak **har** `d` ke liye. Har din 0 se 1 tak scale ki hui `D` readings ki row hai.

**1. Contrast.** Naye din $q$ ke liye, sirf pehli $d$ readings se, $r_{\min}$ aur $r_{\max}$ sabse paas aur sabse door purane din ki Euclidean dooriyan hain:

$$c_d(q) = \frac{r_{\max} - r_{\min}}{r_{\min}}$$

$d$ ka contrast naye dinon par $c_d(q)$ ka **mean** hai. $r_{\min} = 0$ wala naya din us $d$ ke mean se chhod diya jaata hai. Sab chhoot jaayein to contrast `-1`.

**2. Box side.** Purane din unit cube ko barabar bharte, to unka hissa $f$ rakhne wale chhote cube ka volume $f$ hota. Uski side $s$ yahan se aati hai:

$$s^{d} = f$$

**`contrast_by_readings(X, Q, f)` likho.** `X` `(n, D)` shape mein purane dinon ka float array hai, `Q` `(m, D)` mein naye din, aur `f` step 2 ka hissa. `D` lambai ke **do arrays return karo**: `d = 1, 2, ..., D` ke contrast aur box side. Inputs mat badalna.

Har `d` ke liye dooriyan shuru se dobara nikaalna bahut slow hai.
