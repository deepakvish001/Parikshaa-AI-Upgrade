Ek dairy andaaza lagati hai ki kal gaon se kitna doodh aayega. Uska chhota network haath se likha gaya hai, backward pass ke saath, aur tum uska review kar rahe ho.

`X` ka shape `(n, d)` hai, har din ki ek row, aur `y` mein `n` asli maatraayein hain. Weights hain: $A$, shape `(d, k)`; $B$, shape `(k, k)`; aur $v$, shape `(k,)`. Hidden numbers $H_0$ se shuru hote hain aur phir $R$ rounds mein badalte hain (program mein `rounds`). **Har round mein wahi matrix $B$ lagti hai**:

$$H_0 = \tanh(XA) \qquad H_{i+1} = H_i + \tanh(H_i B) \quad \text{for } i = 0, \dots, R - 1$$

Guesses $\hat{y} = H_R v$ hain, aur loss mean squared error hai:

$$L = \frac{1}{n} \sum_{r=1}^{n} (\hat{y}_r - y_r)^2$$

`forward` sahi hai aur waisa hi rahega. **`gradients(X, y, A, B, v, rounds)` ko** chaar cheezein **return karni chahiye**: loss $L$, aur theek slopes $\partial L / \partial A$, $\partial L / \partial B$ aur $\partial L / \partial v$, har ek apne weight ke shape mein. Wo apne inputs nahi badalta. Uske aas paas ka program phir `steps` steps leta hai; har step mein har weight apne slope ke `lr` guna se neeche jaata hai.

**Logon ko kya dikhta hai.** Loss girta hai, par dheere. Kisi ne slopes jaanchne ke liye ek ek weight ko zara sa hilaya aur $L$ ko dekha:

- $v$ ke slopes hamesha sahi hain.
- $B$ ke slopes ek round mein sahi hain aur zyada rounds mein galat.
- $A$ ke slopes ek round mein bhi galat hain. Jab $B$ poora zero se shuru hota hai, to pehle step mein $A$ hilta hi nahi.

Program chalta hai. **Galti dhoondo aur `gradients` ko theek karo.**
