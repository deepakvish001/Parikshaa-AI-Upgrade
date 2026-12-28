Help desk ke paas ek chhota linear model hai jo batata hai ki ek ticket mein kitne minute lagenge. Wo refund queue par train hua tha. Ab use delivery queue seekhni hai, aur agar sirf naye tickets par train karein to wo purane bhool jaata hai.

`w0` mein `d` purane weights hain. `X_old` ki shape `(m, d)` hai aur `X_new` ki `(n, d)`: har row mein ek ticket. `y_old` aur `y_new` asli minutes hain. Weights $w$ ke liye $n$ tickets wali queue ka loss hai

$$L(w) = \frac{1}{2n} \sum_{i=1}^{n} (x_i^\top w - y_i)^2$$

Naye tickets par ise $L_{\text{new}}$ kaho aur purane par $L_{\text{old}}$ (wahan $n$ ki jagah $m$). Weight $j$ ki **importance** batati hai ki purani queue ne use kitna istemal kiya:

$$F_j = \frac{1}{m} \sum_{i=1}^{m} X_{\text{old}}[i, j]^2$$

Strength $\lambda$ ke liye naye weights $w_\lambda$ wo hain jo ise sabse chhota banate hain:

$$J(w) = L_{\text{new}}(w) + \frac{\lambda}{2} \sum_{j=1}^{d} F_j \, (w_j - w0_j)^2$$

**`learn_and_keep(w0, X_old, y_old, X_new, y_new, strengths, room)` likho** aur chaar cheezein isi order mein return karo:

1. har strength ke liye $L_{\text{new}}(w_\lambda)$, diye hue order mein;
2. har strength ke liye $L_{\text{old}}(w_\lambda)$, diye hue order mein;
3. pick: **sabse chhoti** strength jiske liye $L_{\text{old}}(w_\lambda) \le L_{\text{old}}(w0) + \text{room}$ ho. `strengths` mein uski jagah do, 1 se ginkar, ya `0` agar koi strength fit nahi hoti;
4. chuni hui strength ke weights $w_\lambda$, ya `w0` agar pick `0` hai.

Saari strengths alag hain aur kisi bhi order mein aati hain. Inputs ko mat badalna.
