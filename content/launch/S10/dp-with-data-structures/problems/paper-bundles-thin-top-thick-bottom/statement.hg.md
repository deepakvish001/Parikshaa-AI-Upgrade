Ek binder ke paas `n` sheets ek tay order me hain. Sheet `i` ki thickness `t[i]` hai.

Wo is line ko bundles me kaat-ta hai. Har bundle paas-paas ki sheets ka group hai, aur har sheet theek ek bundle me hoti hai. Bundle tabhi accept hota hai jab ye sab sahi ho:

- usme **kam se kam do** sheets hon;
- usme koi sheet uski **pehli** sheet se patli na ho;
- usme koi sheet uski **aakhri** sheet se moti na ho.

**Saari sheets ko accepted bundles me kaatne ke tarike gino,** `1000000007` se modulo karke.

Function `countBindings(n, t)` likho (Python aur C me: `count_bindings`) jo ise lautaye.
