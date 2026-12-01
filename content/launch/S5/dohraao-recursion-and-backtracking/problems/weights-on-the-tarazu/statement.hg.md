Lalit bhaiya Indore me ek chhoti kirana dukaan chalate hain. Wo aaj bhi dal ek purane **tarazu** par tolte hain, do palde wala taraazu. Unke paas `n` lohe ke baat (weights) hain, aur weight `i` ka wazan `w_i` gram hai. Do weights ke gram barabar ho sakte hain, par wo phir bhi do alag weights hain.

Ek grahak theek `x` gram dal maangta hai. Dal hamesha **left palde** par jaati hai. Phir har weight teen me se ek jagah jaata hai:

- **right palde** par;
- **left palde** par, dal ke saath;
- ya wo **box** me hi rehta hai.

Tarazu tab balance hota hai jab dono palde barabar gram uthate hain:

`x + (weights on the left pan) = (weights on the right pan)`

Jaise, 100 g aur 200 g ke weights ke saath, Lalit bhaiya 100 g dal do tareekon se tol sakte hain: sirf 100 g ka weight right palde par, ya 200 g ka weight right palde par aur 100 g ka weight dal ke saath.

Do tareeke tab **alag** hain jab kam se kam ek weight alag jagah par ho.

**Un tareekon ki ginti print karo jinse weights rakhne par `x` gram dal balance ho jaaye.** Agar koi tareeka nahi hai, to `0` print karo.

Ek function `countWays(w, x)` likho (Python aur C me: `count_ways`) jo ye ginti lautaaye.

Zyada se zyada 24 weights ho sakte hain, to `3^24 ≈ 2.8 · 10^11` tak placings hain. Jawab `2^31` paar kar sakta hai: uske liye 64-bit integer lo (C++ aur C me `long long`, Java me `long`).
