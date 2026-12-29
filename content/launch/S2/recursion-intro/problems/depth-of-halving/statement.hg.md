Tumhe `t` numbers `n` milte hain. Har ek ko ek-ek **step** me `1` tak ghatao:

- number even ho to 2 se bhaag do (`÷ 2`);
- number odd ho (aur 1 na ho) to 1 ghatao (`− 1`).

Steps ki ginti ko `f(n)` likho. To `f(1) = 0`, even `n` ke liye `f(n) = 1 + f(n / 2)`, aur odd `n > 1` ke liye `f(n) = 1 + f(n − 1)`. Jaise `7 → 6 → 3 → 2 → 1`, to `f(7) = 4`.

Uski behen Tara is niyam ko ek recursive function `steps(n, level)` ki tarah likhti hai, jahan `level` call stack par abhi ke frame ka number hai (pehli call frame 1, uski banayi call frame 2, aur aise hi). Use har `n` ke liye do cheezein jaanni hain.

Tumhe `t` numbers milte hain. **Har `n` ke liye ek line me do numbers print karo: `f(n)`, aur `steps(n, 1)` chalte waqt sabse gehri jagah par call stack ke frames ki ginti.**

Ise recursion se likho. `n` `10^18` tak bada ho sakta hai, isliye 64-bit number lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). `n = 1` ke liye koi step nahi, par call `steps(1, 1)` khud ek frame hai.
