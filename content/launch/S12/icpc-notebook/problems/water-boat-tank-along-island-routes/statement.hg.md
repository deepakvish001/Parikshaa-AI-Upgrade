**`q` operations karo. Type 1 ke har operation ke liye batao ki path par chalne ke baad water boat ki tank me kitne litres bachte hain.**

- `n` islands `n - 1` routes se jude hain, to kisi bhi do ke beech theek ek path hai. Tank `C` litres ki hai.
- Island `i` ka ek number `d[i]` hai. Agar `d[i] > 0` hai to wahan spring hai: boat `d[i]` litres leti hai, par tank bharte hi ruk jaati hai.
- Agar `d[i] < 0` hai to wahan gaon hai: boat use `-d[i]` litres deti hai, ya jitna paas hai sab, agar wo kam ho.

Operations:

- `1 u v w`: boat island `u` se `w` litres ke saath chalti hai aur island `v` tak path par jaati hai. Path ke har island ko, `u` aur `v` samet, path ke kram me ek baar serve karti hai. **Batao kitne litres bachte hain.** Isse kuch nahi badalta.
- `2 i x`: ab se `d[i] = x`.

Function `tankLevels(n, C, d, routes, ops)` likho (Python aur C me: `tank_levels`) jo type 1 operations ke jawab lautaye.
