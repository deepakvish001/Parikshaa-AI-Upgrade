Har channel me activations aur weights ke peaks ko two ki powers se balance karo, taaki ek channel ka bada peak shared scales na bigaade.

Channel `j` me sabse badi activation ka size $a_j$ aur sabse bade weight ka $w_j$ hai. Saari activations ka ek scale aur saare weights ka ek scale hai. Har channel ke liye whole number $k_j$ chuno, uski activations ko $2^{k_j}$ se bhaag do aur weights ko $2^{k_j}$ se guna karo. Product wahi rehta hai, par peaks khisakte hain:

$$P = \max_j \frac{a_j}{2^{k_j}}$$

$$Q = \max_j w_j \cdot 2^{k_j}$$

Har $k_j$ `-E` se `E` tak ho. $P \cdot Q$ jitna chhota utna achha. Is order me teen cheezein dhoondo:

1. sabse chhota mumkin $P \cdot Q$;
2. use paane wale saare choices me sabse chhota mumkin $P$;
3. dono paane walon me saare channels par $|k_j|$ ka sabse chhota mumkin sum.

**`move_peaks(a, w, E)` likho.** `a` aur `w` same length `n` ke 1-D `int64` arrays hain. Product, `P` aur sum return karo. Inputs ko mat badalna. Two ki power se bhaag ya guna yahan floats me exact hai, to barabar values sach me barabar hain.
