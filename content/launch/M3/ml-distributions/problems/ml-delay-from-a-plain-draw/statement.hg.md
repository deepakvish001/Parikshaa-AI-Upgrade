Uniform draws ko exponential delays me badlo, aur kuch marks par CDF do.

Delay $X \ge 0$ ke liye

$$F(x) = 1 - e^{-x / \text{mean}}$$

$x \ge 0$ par, aur $x < 0$ par $F(x) = 0$; `mean` average delay minutes me ($e$ = 2.71828…). **Plain draw** $u$ (0 se 1 par uniform) us delay $x \ge 0$ ko darshata hai jiske liye $F(x) = u$.

**`late_minutes(draws, marks, mean)` likho.** `draws` aur `marks` 1-D float arrays, lambai alag ho sakti hai; `mean` ek number.

**Do arrays return karo:**

1. har draw ka delay, minutes me;
2. har mark $x$ ke liye $F(x)$ (mark negative ho sakta hai).

Order wahi rakho aur inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
