Chhoti photos par train hone wale linear model mein **bug dhoondho**.

Har photo `d` grey values ki row hai, 0 (kaala) se 255 (safed) tak whole numbers, saath mein grade $y$. Model mein har pixel ka ek weight $w$ aur bias $b$ hai. Weights whole numbers se shuru hote hain.

**`train(X, y, w, b, lr, beta, steps)` ko:**

- har grey value $g$ ko $-1$ aur $1$ ke beech laana hai:

$$x = \frac{g - 128}{128}$$

- har weight ($v$) aur bias ($u$) ki speed 0 se shuru karni hai;
- `steps` steps mein se har ek mein, saari $n$ photos par errors $e_i = x_i \cdot w + b - y_i$ nikaalne hain aur loss $L = \frac{1}{n} \sum_i e_i^2$ note karna hai;
- phir learning rate $lr$ aur momentum $\beta$ (`beta`) se:

$$v \leftarrow \beta v - lr \cdot \frac{2}{n} \sum_{i} e_i x_i \qquad u \leftarrow \beta u - lr \cdot \frac{2}{n} \sum_{i} e_i$$

$$w \leftarrow w + v \qquad b \leftarrow b + u$$

Final `w`, `b` aur note kiye losses return karo. Inputs ko mat badalna.

`main` sahi hai aur waisa hi rehta hai. Wo photos `uint8` mein, shuru ke weights `int64` mein aur baaki sab floats mein deta hai.

**Log kya dekhte hain.** Weights aksar wahin khatam hote hain jahan se shuru hue; sirf bias seekhta hai. Bade learning rate par weights uchhalte hain lekin grades ajeeb. Dark pixels wali photos ko safed kaagaz se bhi chamkeela maana jaata hai.

**Dhoondho kya galat hai aur `train` theek karo.** Ek jagah theek karna shayad kaafi na ho.
