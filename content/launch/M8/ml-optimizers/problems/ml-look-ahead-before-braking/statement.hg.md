Ek team `n` rows par linear model train karti hai. Model ke jawab $Xw$ hain, aur uska loss ye hai:

$$L(w) = \frac{1}{2n} \|Xw - y\|^2 \qquad \nabla L(w) = \frac{1}{n} X^\top (Xw - y)$$

Weights ko ek **push** $v$ hilata hai, jo zero se shuru hota hai. Har step mein purana push pehle ghat kar $\mu v$ ho jaata hai. Ye ghata hua push weights ko hilayega hi, slope kuch bhi kahe. Isliye slope us **spot** par naapa jaata hai jahan akela ghata hua push weights ko le jaata. $\eta$ learning rate hai:

$$v_{new} = \mu v - \eta \nabla L(\text{spot}) \qquad w_{new} = w + v_{new}$$

Editor wala program chalta hai, aur uska loss aksar girta bhi hai. Par haath se jaanchne par dikha: 1 step ke baad weights sahi hain, 2 steps ke baad nahi. $\mu = 0$ par bhi wo step 2 se galat hai.

**Galti dhoondho aur `train(X, y, w, lr, mu, steps)` ko theek karo.** `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `w` mein `d` shuruaati weights hain, `lr` yaani $\eta$ aur `mu` yaani $\mu$. `steps` steps ke baad ke weights return karo, shape `(d,)`. Inputs ko mat badalna.
