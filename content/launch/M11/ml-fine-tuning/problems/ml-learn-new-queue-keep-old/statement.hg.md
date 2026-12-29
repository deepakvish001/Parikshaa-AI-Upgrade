Linear model ko tickets ki nayi queue par aise train karo ki purani na bhoole. Model batata hai ki ticket me kitne minute lagenge.

`w0` me `d` purane weights hain. `X_old` ki shape `(m, d)` aur `X_new` ki `(n, d)` hai: har row me ek ticket. `y_old` aur `y_new` sahi minutes hain. Weights $w$ ke liye $n$ tickets wali queue ka loss hai

$$L(w) = \frac{1}{2n} \sum_{i=1}^{n} (x_i^\top w - y_i)^2$$

Ise naye tickets par $L_{\text{new}}$ aur purane par $L_{\text{old}}$ kaho ($n$ ki jagah $m$). Weight $j$ ki **importance** batati hai ki purani queue ne use kitna use kiya:

$$F_j = \frac{1}{m} \sum_{i=1}^{m} X_{\text{old}}[i, j]^2$$

Strength $\lambda$ ke liye naye weights $w_\lambda$ ise sabse chhota banate hain:

$$J(w) = L_{\text{new}}(w) + \frac{\lambda}{2} \sum_{j=1}^{d} F_j \, (w_j - w0_j)^2$$

**`learn_and_keep(w0, X_old, y_old, X_new, y_new, strengths, room)` likho** aur is order me chaar cheezein return karo:

1. har strength ke liye $L_{\text{new}}(w_\lambda)$, diye order me;
2. har strength ke liye $L_{\text{old}}(w_\lambda)$, diye order me;
3. pick: **sabse chhoti** strength jiske liye $L_{\text{old}}(w_\lambda) \le L_{\text{old}}(w0) + \text{room}$. `strengths` me uski jagah do, 1 se gin kar, ya `0` agar koi fit nahi hoti;
4. chuni hui strength ke weights $w_\lambda$, ya pick `0` ho to `w0`.

Saari strengths alag hain aur kisi bhi order me aati hain. Inputs ko mat badalna.
