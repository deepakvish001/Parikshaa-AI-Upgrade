`k` outputs wale linear model ke mini-batch training loop mein **bug dhoondho**.

Row $i$ (0 se) ke features $x_i$ hain, `X` `(n, d)` ki row $i$, aur sahi jawab $y_i$, `Y` `(n, k)` ki row $i$. Model $\hat{y} = xW + b$ hai, $W$ `(d, k)` aur $b$ `(k,)`.

**`train(X, Y, W, b, lr, size, orders)` ko** aise kaam karna chahiye. `orders` mein har epoch ki ek row hai: row numbers 0 se n − 1, us order mein jisme epoch unhe visit karta hai. Wo hamesha di hui rows ke numbers hain. Har epoch mein:

- Us order mein rows lo, ek baar mein `size`. Aakhri batch mein jo bacha.
- $m$ rows ke har batch (uska apna $m$) ke liye errors $e_i = x_i W + b - y_i$ lo aur dono ko saath badlo, learning rate $lr$:

$$W \leftarrow W - lr \cdot \frac{2}{m} \sum_{i} x_i^\top e_i \qquad b \leftarrow b - lr \cdot \frac{2}{m} \sum_{i} e_i$$

- Aakhri batch ke baad, abhi ke $W$, $b$ par saari $n$ rows ka loss note karo:

$$L = \frac{1}{n} \sum_{i=0}^{n-1} \|x_i W + b - y_i\|^2$$

Final `W`, `b` aur note kiye losses return karo. Inputs ko mat badalna.

**Log kya dekhte hain.** Loss thoda girta hai aur phir ooncha hi rehta hai, training kitni bhi lambi ho. 2 km ki ride aur 12 km ki ride ko lagbhag same guess milta hai, average ke paas. Data theek hai: doosra program use achhe se seekhta hai.

**Dhoondho kya galat hai aur `train` theek karo.**
