Ek lab chhoti photos se haldi powder ko grade karti hai. Har photo `d` grey values ki ek row hai, 0 (kaala) se 255 (safed) tak ke poore numbers, aur uska grade $y$ ek expert ne diya hai. Ek junior engineer ne training likhi hai, aur aap use review kar rahe ho.

Model mein har pixel ka ek weight hai, $w$, aur ek bias $b$. Weights poore numbers se shuru hote hain. `train(X, y, w, b, lr, beta, steps)` ko ye **karna chahiye**:

- Har grey value $g$ ko $-1$ aur $1$ ke beech ke number mein badlo:

$$x = \frac{g - 128}{128}$$

- Har weight ki speed ($v$) aur bias ki speed ($u$) 0 se shuru karo.
- `steps` steps mein se har ek mein, saari $n$ photos ke saath, errors $e_i = x_i \cdot w + b - y_i$ lo aur loss $L = \frac{1}{n} \sum_i e_i^2$ likho.
- Phir speeds badlo, jahan $lr$ learning rate aur $\beta$ (`beta`) momentum hai, aur unke baad parameters:

$$v \leftarrow \beta v - lr \cdot \frac{2}{n} \sum_{i} e_i x_i \qquad u \leftarrow \beta u - lr \cdot \frac{2}{n} \sum_{i} e_i$$

$$w \leftarrow w + v \qquad b \leftarrow b + u$$

Ye sab real numbers ka aam hisaab hai. Aakhri `w`, aakhri `b` aur likhe hue losses ki list return karo. Inputs ko mat badalna.

`main` sahi hai aur waise hi rahega. Wo photos waise hi deta hai jaise camera ki file se aati hain (`uint8`), shuruaati weights poore numbers mein (`int64`), aur baaki sab floats mein.

**Logon ko kya dikhta hai.** Weights aksar bilkul wahin khatam hote hain jahan se shuru hue the; sirf bias seekhta hai. Bade learning rate par weights uchhalte to hain, par grades ajeeb aate hain. Sabse bura haal dark pixels wali photos ka hai: unhe aisa grade milta hai jaise wo safed kaagaz se bhi zyada bright hon.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.** Ek jagah theek karna shayad kaafi na ho.
