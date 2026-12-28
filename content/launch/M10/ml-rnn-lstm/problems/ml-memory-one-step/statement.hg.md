Railway station par ek helper announcement ko word by word sunta hai. Wo har word yaad nahi rakh sakta. Wo sirf numbers ki ek chhoti list rakhta hai, yaani **state**: ab tak jo suna uski memory. Har naya word state ko thoda badalta hai.

Ek step naye word $x$ aur purani state $h$ se nayi state banata hai:

$$h' = \tanh(x W + h U + b)$$

Yahan $x$ word ke `d` numbers ki row hai, $h$ purani state ke `k` numbers ki row hai, $W$ word ko `k` numbers mein badalta hai, $U$ purani state ko `k` numbers mein badalta hai, aur $b$ `k` numbers ki row hai, yaani bias. $\tanh$ har number par alag lagta hai aur use -1 aur 1 ke beech rakhta hai.

**`remember_step(x, h, W, U, b)` likho.** Ye step ek saath `n` announcements ke liye karta hai. Shapes ye hain: `x` hai `(n, d)`, `h` hai `(n, k)`, `W` hai `(d, k)`, `U` hai `(k, k)` aur `b` hai `(k,)`. `x` ki row `i` aur `h` ki row `i` ek hi announcement ki hain, aur sab rows wahi `W`, `U` aur `b` use karti hain. Nayi states return karo, shape `(n, k)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
