`n` gaon ek road par hain, `1` se `n` tak, aur gaon `i` se `i+1` tak road `g_i` km lambi hai. Gaon `i` ke liye ek whole number `t_i` chuno jahan `lo_i ≤ t_i ≤ hi_i`. **Sabse kam total diesel nikaalo, ya `-1` agar `t_i` ka koi bhi choice jod `0` nahi banata.**

- `t_i > 0` ho to gaon `t_i` tanker loads **bhejta hai**. `t_i < 0` ho to gaon `-t_i` loads **leta hai**.
- To negative `hi_i` matlab paani lena hi padega, aur positive `lo_i` matlab bhejna hi padega.
- Bheja hua har load kisi ko milna chahiye, to sab `t_i` ka jod `0` hota hai.
- Ek load ko ek km le jaane me `1` unit diesel lagta hai.

Function `tankerCost(lo, hi, g)` likho (Python aur C me: `tanker_cost`) jo ye number lautaye.
