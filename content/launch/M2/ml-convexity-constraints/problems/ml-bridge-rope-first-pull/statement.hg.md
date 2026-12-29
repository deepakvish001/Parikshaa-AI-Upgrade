Curve ki pehli wo jagah dhundo jahan slope girti hai.

Rassi `n` jagahon par naapi gayi: jagah $i$ doori $x_i$ aur height $y_i$ par hai. Jagahein left se right hain, gaps **barabar nahi**. Jis shape ki slope kabhi na gire wo **convex** hai. Jagah $i$ se $i+1$ tak slope:

$$s_i = \frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$

Jagah $i$ **kheenchi hui** hai jab $s_i < s_{i-1} - 10^{-9}$. Ye chhota number sirf rounding ke liye hai: barabar slopes seedha tukda hai, jo allowed hai. Pehli aur aakhri jagah par sirf ek taraf slope hai, to wo kabhi kheenchi nahi.

**`first_pull(x, y)` likho.** `x` aur `y` lambai `n` ke 1-D float arrays hain; `x` strictly badhta hai.

**Do values return karo:** **pehli** kheenchi jagah ka index (0 se), aur wahan slope ki girawat, $s_{i-1} - s_i$. Koi jagah kheenchi na ho to `-1` aur `0` return karo.

Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
