Ek chemist crystal ka model bana rahi hai. Model me `n` atoms ek line me hain, number `1` se `n`. Uske paas `m` rods hain. Har rod sirf ek jode atoms me fit hoti hai, aur wo **copper** ya **silver** ki hai. Rods chhoti hain: rod do aise atoms ko jodti hai jinke numbers ka fark zyada se zyada `d` hai. Ek hi jode me kai rods fit ho sakti hain; phir bhi wo alag rods hain.

**Frame** rods ka aisa chunav hai jisme

- chuni hui rods par chalkar har atom se har doosre atom tak ja sakte hain, aur
- koi loop nahi hai: koi bhi chuni hui rod hata do to frame do hisson me toot jaata hai.

**Wo frames gino jinme copper rods ki ginti even hai, modulo `998244353`.** Zero bhi even hai. Do frames alag hain agar koi rod ek me hai aur doosre me nahi.

Function `evenCopperFrames(n, d, rods)` likho (Python aur C me: `even_copper_frames`) jo ye ginti lautaye.
