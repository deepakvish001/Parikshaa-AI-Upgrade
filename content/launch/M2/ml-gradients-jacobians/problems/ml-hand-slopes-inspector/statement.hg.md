Haath se nikale gradient ko numerical slopes se check karo aur galat coordinates ki list do.

Loss ko sirf **call** kar sakte ho. $e_j$ wo vector hai jisme jagah $j$ par 1 aur baaki 0:

$$m_j = \frac{\text{loss}(x + h\, e_j) - \text{loss}(x - h\, e_j)}{2h}$$

Di hui slope $g_j$ ke liye **relative error**:

$$r_j = \frac{|g_j - m_j|}{\max(|g_j|,\ |m_j|,\ 0.001)}$$

Coordinate galat hai jab $r_j$ `tol` se **bada** ho.

**`inspect_slopes(loss, x, claimed, h, tol)` likho.** `loss` shape `(d,)` ka array leta hai aur ek number lautata hai. `x` aur `claimed` ki shape `(d,)` hai. `x` integer array ho sakta hai.

**$d$ relative errors aur galat coordinates ki list, 0 se, badhte order me return karo.** Return par `x` waisa hi hona chahiye.

Aas paas ka program loss ko $n$ rows wali table $A$, targets $y$ aur number `lam` se banata hai:

$$\text{loss}(x) = \frac{1}{n}\sum_{i=1}^{n} (A_i \cdot x - y_i)^2 + \text{lam} \cdot \sum_{j} x_j^4$$
