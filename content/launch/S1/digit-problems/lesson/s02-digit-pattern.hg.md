n = 40719 lo. Do operations saara kaam karte hain:

- `n % 10` **aakhri digit** deta hai: 40719 % 10 = 9.
- `n / 10` use **hata deta hai**, kyunki integer division fraction kaat deta hai: 40719 / 10 = 4071.

Dono ko `n > 0` rehne tak dohraao, aur har digit ek baar nikalta hai, **daayein se baayein**: 9, 1, 7, 0, 4. Problem se problem sirf shuruaati value aur `d` use karne wali line badalti hai:

| Kya chahiye | Shuruaat | Loop ke andar |
|---|---|---|
| digits ki ginti | `count = 0` | `count++` |
| digits ka jod | `sum = 0` | `sum += d` |
| sabse bada digit | `biggest = 0` | `if (d > biggest) biggest = d;` |
| digits ka guna | `prod = 1` | `prod *= d` |

Udaharan 1 pehle teen ek hi loop me karta hai. 40719 ke liye ye `5 21 9` chhaapta hai: 5 digits, 4 + 0 + 7 + 1 + 9 = 21, aur 9 sabse bada. `biggest` ko 0 se shuru karna surakshit hai, kyunki digit kabhi 0 se neeche nahi hota. Guna 1 se shuru hona chahiye, warna 0 hi rahega.

Loop `n` ko **mita deta hai**: baad me `n` 0 hai. Number baad me bhi chahiye to pehle copy kar lo.
