`k`-wan triangle number `T(k) = 1 + 2 + ... + k` hai. To `T(k) = T(k − 1) + k`, aur `T(0) = 0`. Jaise laddoos ke triangle stack me upar 1, agli row me 2, aise aage. **`n` diya hai, `T(1), T(2), ..., T(n)` ek line par single spaces ke saath print karo.**

Ise **ek** recursive function `triangle(k)` se likho jo `T(k)` lautata hai:

- base case `k = 0` hai: ye `0` lautata hai aur kuch print nahi karta;
- warna ye `triangle(k − 1)` bulata hai, `k` jodta hai, **result ko wapas upar aate waqt print karta hai**, aur use lautata hai.

To akeli call `triangle(n)` poori line print karti hai. `k` par loop mat lagao, aur formula `k(k + 1)/2` use mat karo.
