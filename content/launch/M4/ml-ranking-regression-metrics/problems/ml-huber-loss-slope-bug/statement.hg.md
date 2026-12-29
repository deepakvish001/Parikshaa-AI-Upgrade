Huber loss theek karo, jo squared loss se naram loss hai. Miss $r = p - y$ (guess minus sach) aur limit $\delta > 0$ (delta) ke liye:

$$H_\delta(r) = \frac{1}{2} r^2 \quad \text{if } |r| \le \delta$$

$$H_\delta(r) = \delta \cdot \left(|r| - \frac{\delta}{2}\right) \quad \text{if } |r| > \delta$$

Chhoti miss square hoti hai, badi seedhi line par badhti hai, aur dono hisse bina uchhaal ke milte hain.

Har limit ke liye $n$ trips ka **mean loss** chahiye, aur **slope**: guess $p$ ke hisaab se $H_\delta(r)$ ke derivative ka trips par mean. Positive slope matlab guess neeche karne se loss ghatega.

Editor wala program **kharab** hai:

- jab ek guess dheere-dheere sach se door jaata hai, loss $|r| = \delta$ par achanak uchhal jaata hai;
- jab zyada tar guesses bahut **kam** hain, training unhe aur neeche dhakelti hai.

**`gentle_loss(guess, truth, deltas)` theek karo.** `guess` aur `truth` `n` lambai ke 1-D float arrays hain, `deltas` 1-D float array. `deltas` jitne lambe **do 1-D arrays return karo**: mean losses aur slopes. Inputs mat badalna. Kharab program sample 1 par hi fail hota hai.
