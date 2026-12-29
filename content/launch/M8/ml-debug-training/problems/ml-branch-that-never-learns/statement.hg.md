Aise network ke haath se likhe backward pass mein **bug dhoondho** jo ek hi matrix kai baar lagata hai.

`X` ka shape `(n, d)` hai, `y` mein `n` asli values. Weights: $A$ `(d, k)`, $B$ `(k, k)`, $v$ `(k,)`. $R$ rounds (`rounds`) hain, aur **har round same $B$ use karta hai**:

$$H_0 = \tanh(XA) \qquad H_{i+1} = H_i + \tanh(H_i B) \quad \text{for } i = 0, \dots, R - 1$$

Guesses $\hat{y} = H_R v$ hain, aur loss hai

$$L = \frac{1}{n} \sum_{r=1}^{n} (\hat{y}_r - y_r)^2$$

`forward` sahi hai aur waisa hi rehta hai. **`gradients(X, y, A, B, v, rounds)` ko** loss $L$ aur exact slopes $\partial L / \partial A$, $\partial L / \partial B$, $\partial L / \partial v$ return karne chahiye, har ek apne weight ke shape mein, inputs badle bina. Phir program `steps` steps leta hai; har step mein har weight `lr` guna apne slope se neeche jaata hai.

**Log kya dekhte hain.** Loss girta hai, lekin dheere. Ek ek weight hilakar dikhta hai:

- $v$ ke slopes hamesha sahi.
- $B$ ke ek round mein sahi, zyada rounds mein galat.
- $A$ ke ek round mein bhi galat. $B$ saare zeros se shuru ho to $A$ pehle step mein bilkul nahi hilta.

**Dhoondho kya galat hai aur `gradients` theek karo.**
