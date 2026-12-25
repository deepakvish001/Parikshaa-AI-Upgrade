Ek chhoti film unit purane sheher me shooting kar rahi hai. `n` scenes hain. Shooting scene `1` se shuru hoti hai aur scene `n` ke baad film poori ho jaati hai. Scene `v` shoot karne me `t[v]` minute lagte hain.

Har scene ke baad director agla scene parchi se chunti hai. `m` follow-ups hain, har ek `a b w` likha hai: scene `a` ke baad wo scene `b` shoot kar sakti hai, weight `w` ke saath. Wo current scene ke follow-ups me se ek ko `w` bata us scene ke saare follow-ups ke total weight ki probability se chunti hai. Scene `n` ko chhodkar har scene ka kam se kam ek follow-up hai, scene `n` ka koi nahi, aur follow-ups ki koi chain kisi scene par dobara nahi lautti. **Scene ke number se order ka kuchh pata nahi chalta.**

Maan lo `T` un saare scenes ke total minute hain jo shoot hue, pehla aur aakhri bhi. **`T` ki expected value (average) aur `T` ka variance nikalo.** Variance `(T - E)^2` ka average hai, jahan `E` `T` ka average hai. Ye batata hai ki asli time average se aam taur par kitna door rehta hai.

Dono jawab fractions hain. Har ek ko `p * q^-1 mod 998244353` ke roop me print karo, jahan fraction `p/q` hai aur `q^-1` wo number hai jiske liye `q * q^-1 = 1 (mod 998244353)`.

Function `shootStats(n, t, a, b, w)` likho (Python aur C me: `shoot_stats`) jo dono values lautaye.
