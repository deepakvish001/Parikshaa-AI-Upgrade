Ek doodh company ko apne pehle `k` depot sheher ke `n` tea stalls mein se `k` par rakhne hain. Jo stall ab tak chune gaye har depot se door hai, uske agla chune jaane ka **chance zyada** hona chahiye. Kismat aapko di gayi hai: `u` mein 0 se 9999 tak ke `k` whole numbers hain, aur $u_j$ ka matlab hai fraction $u_j / 10000$.

1. Pehla depot wo stall hai jiska index $\lfloor u_0 \cdot n / 10000 \rfloor$ hai.
2. Har agle depot $j$ ke liye stall $i$ ka weight $w_i$ ab tak chune gaye **sabse paas wale** depot se uski squared distance hai:

$$w_i = \min_{c \in \text{chosen}} \|x_i - x_c\|^2$$

3. $W$ saare weights ka sum hai aur $C_i = w_0 + w_1 + \dots + w_i$. Agla depot wo **sabse chhota** index $i$ hai jiske liye

$$C_i > \frac{u_j}{10000} \cdot W$$

4. Agar $W = 0$ ho, to agla depot wo sabse chhota index hai jo abhi tak nahi chuna gaya.

**`first_depots(stalls, k, u)` likho.** `stalls` shape `(n, d)` ka integer array hai aur `u` length `k` ka integer array. `k` chune hue indices usi kram mein return karo jismein wo chune gaye, aur saare `k` depot rakhne ke baad weights $w_i$ ka sum. Sab kuch whole number hai, isliye bina rounding ke compare karo: dono taraf 10000 se multiply karo.
