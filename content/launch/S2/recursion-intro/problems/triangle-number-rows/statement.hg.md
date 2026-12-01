Lalitha aunty ki mithai ki dukaan counter par laddoo ek triangle me sajaati hai: sabse upar ki row me 1 laddoo, agli me 2, aur aise hi aage. `k` rows wale stack me `T(k) = 1 + 2 + ... + k` laddoo hote hain. Har nayi row `k` laddoo jodti hai, to `T(k) = T(k − 1) + k`, aur `T(0) = 0`.

Unhe 1 row se `n` rows tak har stack size ke liye price card chahiye. **`T(1), T(2), ..., T(n)` ek line me, single spaces se alag karke print karo.**

Ise **ek** recursive function `triangle(k)` se likho jo `T(k)` lautata hai:

- base case `k = 0` hai: ye `0` lautata hai aur kuch print nahi karta;
- warna ye `triangle(k − 1)` bulata hai, `k` jodta hai, **result ko wapas upar aate waqt print karta hai**, aur use lautata hai.

To akeli call `triangle(n)` poori line print karti hai. `k` par loop mat lagao, aur formula `k(k + 1)/2` use mat karo.
