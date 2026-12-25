Registan me khazane ka ek maidaan `R` rows aur `C` columns ke squares ki table hai. Har square me explorers ek depth `d` tak khodte hain, jo `0` se `K` tak ka whole number hai. Ek square ko depth `d` tak khodne se `g_d` coins milte hain, aur har square ki apni list `g_1, ..., g_K` hai. Value negative bhi ho sakti hai, kyunki khodne me paisa lagta hai. Depth `0` se `0` coins milte hain.

Jab do padosi saath me gehre hon to ret khiskti hai. Har do squares ke liye jinki ek side common hai, depths `a` aur `b` ke saath: agar `a + b > T` hai, to explorers `T` se upar `a + b` ki **har** unit ke liye `P` coins bharte hain. Yaani wo `P · (a + b - T)` coins bharte hain. Agar `a + b ≤ T` hai, to kuch nahi bharte.

**Har square ke liye ek depth aise chuno ki khodne ke coins minus saare payments jitna ho sake utna bada ho.** Ye sabse bada number batao.

Function `bestDig(R, C, K, T, P, gain)` likho (Python aur C me: `best_dig`) jo ise lautaye.
