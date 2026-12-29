`n` scenes hain. Shooting scene `1` se shuru hoti hai aur scene `n` ke baad khatam; scene `v` me `t[v]` minute lagte hain. `T` shoot hue saare scenes ke total minutes hain, pehla aur aakhri bhi. **`T` ki expected value (average) aur `T` ka variance nikalo.**

- `m` follow-ups `a b w` hain: scene `a` ke baad scene `b` shoot ho sakta hai, weight `w` ke saath. Follow-up `w` bata us scene ke saare follow-ups ke total weight ki probability se chuna jaata hai.
- `n` ko chhodkar har scene ka kam se kam ek follow-up hai, `n` ka koi nahi, aur follow-ups ki koi chain kisi scene par dobara nahi lautti. **Scene ke number se order ka kuchh pata nahi chalta.**
- Variance `(T - E)^2` ka average hai, jahan `E` `T` ka average hai.

Dono jawab fractions hain. Har `p/q` ko `p * q^-1 mod 998244353` ke roop me print karo, jahan `q^-1` wo number hai jiske liye `q * q^-1 = 1 (mod 998244353)`.

Function `shootStats(n, t, a, b, w)` likho (Python aur C me: `shoot_stats`) jo dono values lautaye.
