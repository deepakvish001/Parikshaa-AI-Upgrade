**Bug dhoondo.** Ek typing institute andaaza lagata hai ki clerk ka typing test kaun pass karega. Student $i$ ke $d$ clues $x_{i1}, \dots, x_{id}$ hain aur ek result $y_i$: pass ke liye 1, fail ke liye 0. Base $b$ aur weights $w_1, \dots, w_d$ ke saath student ka score $z_i$ hai aur pass hone ka chance $p_i$:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

Har student ke liye dekho ki jo sach mein hua, use kitna chance diya gaya tha. Loss is chance ke $-\log$ ka $n$ students par **mean** hai, aur saath mein weights par penalty hai, jiski taakat $\lambda$ (program mein `lam`) hai; $b$ par penalty kabhi nahi:

$$J = \frac{1}{n} \sum_{i} \left( \log(1 + e^{z_i}) - y_i z_i \right) + \frac{\lambda}{2} \sum_{j} w_j^2$$

Program ko $J$, uska slope $\frac{\partial J}{\partial b}$ aur slopes $\frac{\partial J}{\partial w_j}$ return karne hain. Iske formulas kaagaz par check ho chuke hain aur program kabhi error dekar nahi rukta. Phir bhi institute ne ye dekha:

- Base ka slope hamesha sahi hai.
- Sirf ek student ho to sab kuch sahi hai.
- Zyada students hon to loss aur weights ke slopes aksar galat hain. Isse bhi ajeeb: agar do students **apne results badal lein**, to ek bhi number nahi badalta.

**`loss_and_pull(X, y, b, w, lam)` ko theek karo.** `X` ka shape `(n, d)` hai, `w` ka shape `(d,)`, aur `b` aur `lam` numbers hain. `y` usi table se kaata gaya hai jisse `X`, uska aakhri column, aur uska shape `(n, 1)` hai. Teen cheezein return karo: loss, `b` ka slope, aur shape `(d,)` ka array jismein weights ke slopes hain. Inputs ko mat badalna.

Starter mein toota hua function hai. Use theek karo ya dobara likho. Uske aas paas ka program cases padhta hai aur result print karta hai, aur usmein koi galti nahi hai.
