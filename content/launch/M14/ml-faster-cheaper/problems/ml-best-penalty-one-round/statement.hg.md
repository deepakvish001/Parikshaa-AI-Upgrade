Leave-one-out error se ridge penalty chuno, har chhodi row ke liye dobara fit kiye bina.

**`outside_errors(X, y, lams)` likho.** `X` `(n, p)`, `y` `(n,)`, `lams` mein `m` penalties $\lambda > 0$ kisi bhi order mein. Guess $w \cdot x$ hai, koi constant term nahi. Trips ke set ke liye $w$ isko minimise karta hai:

$$\sum_i (y_i - w \cdot x_i)^2 + \lambda \sum_j w_j^2$$

(jod, mean nahi). Trip `i` ko bahar rakho, baaki $n - 1$ par usi $\lambda$ se $w$ fit karo, aur trip `i` ka guess $g_i$ lo.

$$E(\lambda) = \frac{1}{n} \sum_{i=1}^{n} (y_i - g_i)^2$$

`n = 1` ho to $w$ sab zeros.

**Best penalty, aur `lams` ke order mein `m` errors ka array return karo.** Best **list mein pehla** hai jiska error sabse chhote se `0.000001` ke andar ho. `p`, `n` se bada ho sakta hai. Inputs ko mat badalna.

1500 trips aur 100 penalties ho sakte hain; 150,000 baar fit karna bahut slow hai.
