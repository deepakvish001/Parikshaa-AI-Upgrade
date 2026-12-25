College gate se do buses nikalti hain. Har bus ka apna fare hai: ek fixed `base` amount aur har kilometre ke `perKm` rupaye.

**Method `fareRule(base, perKm)` likho.** Ye ek `Function<Integer, Integer>` lambda ke roop mein return karta hai. Jab program us par `apply(km)` call kare, to jawab `base + perKm * km` ho. `0` km ki ride ka bhi `base` lagta hai.

Baaki program likha hua hai. Wo pehle bus `1` ka rule banata hai, phir bus `2` ka, aur uske baad hi fare poochta hai. Har rule ko apne do numbers yaad rehne chahiye.
