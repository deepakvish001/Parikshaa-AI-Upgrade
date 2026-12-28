Ek canteen mausam ki kai readings se andaaza lagati hai ki kal kitni plates lagengi. Kuch readings lagbhag ek hi baat kehti hain, isliye kuch **directions** mein data lagbhag badalta hi nahi. Penalty sabse zyada unhi kamzor directions ko dabati hai. Cook ye baat penalties ki lambi list ke liye ek saath dekhna chahta hai.

Penalty $\lambda$ ke liye ridge weights $w_\lambda$ ise sabse chhota banate hain (intercept nahi hai, data jaisa hai waisa hi lo):

$$\|y - Xw\|^2 + \lambda \|w\|^2$$

Yahan $X$ mein readings hain, har din ki ek row, $y$ mein har din ki plates hain, aur $\|v\|^2$ matlab $v$ ke squares ka sum.

$s_1, \dots, s_k$ ko $X$ ki singular values maano, jahan $k = \min(n, d)$; koi value 0 bhi ho sakti hai. Direction $i$ apne seedhe least squares fit ka itna **share** rakhti hai:

$$f_i = \frac{s_i^2}{s_i^2 + \lambda}$$

**`shrink_report(X, y, lams)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, `lams` ki shape `(m,)` aur uski har penalty kam se kam 1 hai. Shape `(m, 4)` ka array return karo. Har penalty ki row mein isi kram mein ye hain:

1. $k$ directions mein sabse chhota share;
2. **effective number of weights**, yaani saare $k$ shares ka sum;
3. squared error $\|y - Xw_\lambda\|^2$ (sum, mean nahi);
4. weights ka squared size $\|w_\lambda\|^2$.

`lams` ka kram wahi rakho. Inputs ko mat badalna. Penalties hazaaron ho sakti hain, isliye har ek ke liye problem shuru se solve mat karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
