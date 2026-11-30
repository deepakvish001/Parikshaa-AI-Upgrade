Ishaan apne purane calculator par ek game khelta hai. Wo ek number `n` type karta hai. Phir, jab tak display par `1` na aa jaaye, wo har **step** me ek key dabaata hai:

- agar number even hai, wo `÷ 2` dabaata hai;
- agar number odd hai (aur 1 nahi), wo `− 1` dabaata hai.

Steps ki ginti ko `f(n)` likho. To `f(1) = 0`, even `n` ke liye `f(n) = 1 + f(n / 2)`, aur odd `n > 1` ke liye `f(n) = 1 + f(n − 1)`. Jaise `7 → 6 → 3 → 2 → 1`, to `f(7) = 4`.

Uski behen Tara is niyam ko ek recursive function `steps(n, level)` ki tarah likhti hai, jahan `level` call stack par abhi ke frame ka number hai (pehli call frame 1, uski banayi call frame 2, aur aise hi). Use har `n` ke liye do cheezein jaanni hain.

Tumhe `t` numbers milte hain. **Har `n` ke liye ek line me do numbers print karo: `f(n)`, aur `steps(n, 1)` chalte waqt sabse gehri jagah par call stack ke frames ki ginti.**

Ise recursion se likho. `n` `10^18` tak bada ho sakta hai, isliye 64-bit number lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). `n = 1` ke liye koi step nahi, par call `steps(1, 1)` khud ek frame hai.
