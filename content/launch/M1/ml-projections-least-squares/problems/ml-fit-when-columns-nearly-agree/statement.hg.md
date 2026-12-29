Jab `A` ke kuch columns lagbhag barabar hon tab least squares weights sahi sahi nikaalo.

`A` ka column $j$ microphone $j$ ke `m` samples hai, aur `y` achhi recording ke `m` samples. **Mix** wo weights $x$ hain jinse $y - A x$ ke squares ka jod sabse chhota ho.

$A^\top A$ ke raaste se chalne par, jab do columns lagbhag barabar hon, digits kho jaate hain: weights chauthe digit se galat, kabhi pehle se. Khud `A` me abhi bhi kaafi digits hain.

**`best_mix(A, y)` likho.** `A` `(m, n)` float array hai, `m ≥ n`, `y` me `m` numbers.

**Teen cheezein return karo:**

- `x`: best mix ke `n` weights;
- `fresh`: `n` numbers; `fresh[j]` column $j$ ke us hisse ki lambai hai jo usse **pehle** wale columns ka koi mix nahi bana sakta (pehle column ke liye uski apni lambai); sab positive hain;
- `left`: $y - A x$ ki lambai, ek number.

$$\text{length}(w) = \sqrt{w_1^2 + w_2^2 + \dots + w_m^2}$$

Har `fresh[j]` apne column ki lambai ka kam se kam $10^{-7}$ guna hai, isliye theek ek best mix hai. `A` se seedha kaam karne wala dhyan se likha program tolerance ke andar rehta hai. Aisa karne wale NumPy functions, jaise `np.linalg.lstsq`, allowed hain; khud steps banane se zyada seekhoge.
