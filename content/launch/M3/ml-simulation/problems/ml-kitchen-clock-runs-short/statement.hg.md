`walk(x0, s, a, b, z, u)` theek karo, jo waiting times ka Metropolis-Hastings sampler hai.

$x > 0$ ke liye target iske proportional hai:

$$p(x) = x^{a} \cdot e^{-b x}$$

$x$ se ek step:

1. $y = x \cdot e^{s z}$ propose karo, $z$ standard normal.
2. uniform $u$ (0 se 1) $A(x, y)$ se chhota ho to $y$ par jao, warna wahin raho.

Proposal density $q(x, y)$ ho to move chance ko ye maanna hai:

$$p(x) \cdot q(x, y) \cdot A(x, y) = p(y) \cdot q(y, x) \cdot A(y, x)$$

aur $A$ 0 se 1 me aisa **sabse bada** chance hai.

Starter chalta hai par galat: $a = 2$, $b = 1$, $s = 1$ par average wait 3 minute honi chahiye, par 200,000 steps baad lagbhag 1.93 batata hai, aur uski list me sirf lagbhag 125,000 entries hain.

**`walk(x0, s, a, b, z, u)` theek karo.** Walk `x0` se shuru; `z`, `u` lambai `n` ke arrays, step `i` `z[i]`, `u[i]` use karta hai.

**`n` floats ka array return karo:** har step ke baad ki position (start shaamil nahi). Inputs ko mat badalna. Aas paas ka program summary print karta hai.
