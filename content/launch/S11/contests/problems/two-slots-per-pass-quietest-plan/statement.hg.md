Ek ground station ke paas ek hi dish hai. Aaj usse `n` satellite passes record karne hain. Pass `i` ko dish ke `d_i` minute lagataar chahiye, aur har satellite do baar dikhta hai.

Pass `i` ke liye uski do windows me se theek ek chunni hai:

- minute `a_i` se shuru, noise level `p_i`, ya
- minute `b_i` se shuru, noise level `q_i`.

Minute `x` se shuru hone wali window `x, x+1, ..., x+d_i-1` minutes leti hai. Dish ek time par ek hi satellite record karti hai, isliye **chuni hui koi do windows ek bhi minute share nahi kar sakti**.

**Chuni hui windows ke sabse bade noise level ki sabse chhoti possible value batao.** Agar koi bhi choice kaam na kare to jawab `-1` hai.

Function `minNoise(n, passes)` likho (Python aur C me: `min_noise`) jo ye value lautaye.
