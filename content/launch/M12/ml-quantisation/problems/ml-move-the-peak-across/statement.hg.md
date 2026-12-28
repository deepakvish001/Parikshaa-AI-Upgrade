Ek layer activations ko weights se channel dar channel multiply karti hai. Channel `j` mein sabse badi activation ka size $a_j$ hai aur sabse bade weight ka size $w_j$ (size matlab bina sign ki value). Saari activations ek scale baantti hain aur saare weights ek scale, isliye ek bahut badi choti wala channel baaki sab ki baareeki bigaad deta hai.

Ek raasta hai. Har channel ke liye ek poora number $k_j$ chuno, uski activations ko $2^{k_j}$ se divide karo aur uske weights ko $2^{k_j}$ se multiply karo. Product wahi rehta hai, par chotiyan khisak jaati hain:

$$P = \max_j \frac{a_j}{2^{k_j}}$$

$$Q = \max_j w_j \cdot 2^{k_j}$$

Har $k_j$ `-E` se `E` tak hona chahiye, aur har channel ka apna hota hai. $P \cdot Q$ jitna chhota, utna achha. Teen cheezein is kram mein nikalo:

1. sabse chhota mumkin $P \cdot Q$;
2. use paane wale saare tareekon mein sabse chhota mumkin $P$;
3. dono ko paane wale saare tareekon mein saare channels par $|k_j|$ ka sabse chhota mumkin sum, kyunki jis channel ko chheda hi nahi uska koi kharch nahi.

**`move_peaks(a, w, E)` likho.** `a` aur `w` ek hi lambai `n` ke 1-D `int64` arrays hain. Product, `P` aur sum return karo. Inputs ko mat badalna. Yahan do ki power se divide ya multiply karna floats mein exact hai, isliye barabar values sach mein barabar hoti hain.
