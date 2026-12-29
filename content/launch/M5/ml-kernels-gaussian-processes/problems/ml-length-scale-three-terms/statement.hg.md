List mein se Gaussian process ka wo **length scale** $\ell$ chuno jiske under temperature readings (mean pehle se ghata hua) sabse zyada mumkin hon.

Ek length scale ke liye ghanton $t$ par $n$ readings $y$ jointly normal hain, mean 0 aur covariance matrix

$$C_{ij} = s \cdot \exp(-\frac{(t_i - t_j)^2}{2 \ell^2}) + v \cdot [i = j]$$

jahan $s$ temperature ka variance hai, $v$ reading error ka, aur $[i = j]$ diagonal par 1 aur baaki jagah 0. $y$ ki density ka natural logarithm teen terms ka jod hai:

$$-\frac{1}{2} y^\top C^{-1} y \quad - \frac{1}{2} \log \det C \quad - \frac{n}{2} \log(2 \pi)$$

**`pick_length(t, y, s, v, lengths)` likho.** `t` aur `y` `n` lambai ke 1-D arrays hain, `lengths` `g` alag length scales ka 1-D array, kisi bhi kram mein. **Sabse bade total wala length scale return karo, aur `(g, 3)` shape ka array** jisme diye kram mein har length scale ke teen terms, sign samet, hon.

`0.000000001` se kam farak wale totals barabar hain: unme **sabse chhota** length scale lo. Inputs mat badalna.
