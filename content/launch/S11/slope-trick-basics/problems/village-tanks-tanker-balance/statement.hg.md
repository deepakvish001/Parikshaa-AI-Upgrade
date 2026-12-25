Marathwada me ek road par `n` gaon hain, `1` se `n` tak number ke. Gaon `i` se gaon `i+1` tak road `g_i` km lambi hai. Garmi me district office tanker se gaon ke tanks ke beech paani le jaata hai.

Gaon `i` ke liye tum ek whole number `t_i` chunte ho jahan `lo_i ≤ t_i ≤ hi_i`. Agar `t_i > 0` hai to gaon `t_i` tanker loads **bhejta hai**. Agar `t_i < 0` hai to gaon `-t_i` loads **leta hai**. Negative `hi_i` ka matlab gaon ko paani lena hi padega. Positive `lo_i` ka matlab paani na bheje to tank overflow ho jayega.

Bheja hua har load kisi gaon ko milna chahiye, to sab `t_i` ka jod `0` hota hai. Ek load ko ek km le jaane me `1` unit diesel lagta hai.

**Sabse kam total diesel nikaalo, ya `-1` agar `t_i` ka koi bhi choice jod `0` nahi banata.**

Function `tankerCost(lo, hi, g)` likho (Python aur C me: `tanker_cost`) jo ye number lautaye.
