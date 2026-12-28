Ek food delivery app ko apni screens test karne ke liye banaye hue kitchen waiting times chahiye. $x > 0$ minute ka wait is anupaat mein aana chahiye:

$$p(x) = x^{a} \cdot e^{-b x}$$

Aise times seedhe nikaalne ka tareeka kisi ko nahi pata, isliye ek program ek wait se doosre wait par **chalta** hai. $x$ par khade hokar ek step ye karta hai:

1. Wo ek proposal $y = x \cdot e^{s z}$ banata hai, jahan $z$ standard normal distribution ka ek draw hai.
2. Agar coin $u$, yaani 0 aur 1 ke beech ka uniform number, move chance $A(x, y)$ se chhota ho to wo $y$ par jaata hai. Warna $x$ par hi rehta hai.

Maano $q(x, y)$ wo density hai jisse $x$ se nikla proposal $y$ par girta hai. Move chance ko waits ke har jode ka balance rakhna hai, yaani jitni aawajahi ek taraf utni hi doosri taraf:

$$p(x) \cdot q(x, y) \cdot A(x, y) = p(y) \cdot q(y, x) \cdot A(y, x)$$

0 se 1 tak ke jo bhi chances aisa karte hain, unmein $A$ **sabse bada** wala hai.

**Dikkat.** Starter mein ek program hai jo bina error ke chalta hai par galat hai. $a = 2$, $b = 1$, $s = 1$ par average wait 3 minute hona chahiye. 200,000 steps ke baad program lagbhag 1.93 batata hai, aur uski list mein sirf lagbhag 125,000 waits hain.

**`walk(x0, s, a, b, z, u)` ko theek karo.** Walk `x0` se shuru hoti hai. `z` aur `u` length `n` ke arrays hain; step `i` mein `z[i]` aur `u[i]` lagte hain. `n` floats ka array return karo: har step ke baad walker kahan khada hai. Shuruaat khud list mein nahi hai. Inputs ko mat badalna.

Function ke aas paas ka program list ka chhota sa saar print karta hai.
