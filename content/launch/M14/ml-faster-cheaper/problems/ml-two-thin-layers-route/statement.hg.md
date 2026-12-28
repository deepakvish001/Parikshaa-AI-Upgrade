Parcel app ke route model mein ek moti layer hai: `(m, n)` shape ki weight matrix $W$. Team uski jagah do patli layers lagana chahti hai, `(m, k)` shape ki matrix $A$ aur `(k, n)` shape ki matrix $B$, taaki $AB$ $W$ ke kareeb ho. Width $k$ kam se kam `1` hai aur zyada se zyada `m` aur `n` mein se chhota.

Pair kitna door hai, ye relative error se naapte hain

$$e = \frac{\|W - AB\|_F}{\|W\|_F}, \qquad \|M\|_F = \sqrt{\sum_{i,j} M_{ij}^2}$$

Agar $W$ poori zero hai, to $e$ `0` hai jab $AB$ bhi poori zero ho.

**`thin_pair(W, eps, batch)` likho.** **Sabse chhoti** width $k$ dhoondho jiske liye kisi pair ka $e \le \text{eps} + 10^{-9}$ ho, aur is width par **sabse kam** error wala pair. Chaar cheezein return karo:

- `(m, k)` shape ka `A` aur `(k, n)` shape ka `B`; sabse kam error wala koi bhi pair chalega;
- `thin`, jo `True` hai jab pair ko moti layer se **sach mein kam** multiplications chahiye (barabar nahi chalega). Ek input par pair ka kharch $k(m + n)$ hai aur uske bina $m \cdot n$;
- `batch` inputs ki multiplications, `thin` `True` ho to pair ke saath, warna moti layer ke saath.

`W` ko mat badalna. Function ke aas paas ka program cases padhta hai, tumhare `A` aur `B` se $e$ nikaalta hai, aur result print karta hai.
