Wo grey threshold dhoondho jo ink ko kagaz se sabse achha alag kare (Otsu ka tareeka).

`img` `uint8` array `(H, W)` hai. 0 se 254 tak ki line `T` grey **zyada se zyada `T`** wale pixels ko ink group mein, baaki ko paper mein daalti hai. Groups ke pixel shares $w_0$, $w_1$ aur mean greys $m_0$, $m_1$ ho to

$$B(T) = w_0 \cdot w_1 \cdot (m_0 - m_1)^2$$

Sirf wo lines gini jaati hain jinme **dono groups khaali nahi**. Best wo jiska $B$ sabse bada. Sabse bade se $10^{-9}$ se kam neeche wala $B$ barabar achha hai, aur barabar walon mein **sabse chhota `T`** jeetta hai.

$V$ saare pixels ka variance ho (unke mean se squared doori ka mean):

$$\text{clear} = \frac{B(T)}{V}$$

**`ink_line(img)` likho.** `(T, B, clear)` return karo. Saare pixels ka grey same ho to `(-1, 0.0, 0.0)` return karo. `img` ko mat badalna.
