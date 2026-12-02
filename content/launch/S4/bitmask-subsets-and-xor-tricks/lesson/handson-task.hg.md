Ek mithai ki dukaan me ladoo ke n dibbe hain, 0 se n − 1 tak numbered. Dibba i me c[i] ladoo hain. Dukaan ladoo theek k ki trays me pack karti hai, aur tray poori bhari honi chahiye. Grahak dibbon ka koi bhi **non-empty set** khareed sakta hai, par sirf tab jab uske saare ladoo poori trays bharein, ek bhi na bache.

**Dibbon ke un non-empty sets ko gino jinke ladoo ki kul ginti k ka multiple hai.**

Input me pehli line par n aur k hain, phir doosri line par n numbers c[0] se c[n − 1]. 1 ≤ n ≤ 20, 1 ≤ k ≤ 10^9 aur 1 ≤ c[i] ≤ 10^9. 1 number print karo.

`4 7` aur dibbe `4 3 10 7` ke liye 5 print karo. Sets {4, 3}, {7}, {4, 10}, {4, 3, 7} aur {4, 10, 7} hain: unke totals 7, 7, 14, 14 aur 21 hain. `3 5` aur `5 10 15` ke liye 7 me se har 1 non-empty set chalta hai, to 7 print karo.

Is chapter ka tool use karo. Dibba i ko bit i maano, aur 1 se 2^n − 1 tak har mask m ke liye `sum[m]` ko 1 step me bharo: `low = m & -m`, phir `sum[m] = sum[m ^ low] + c[i]` jahan i low ka index hai. `sum[m] % k == 0` wale masks gino. Ek total 20 · 10^9 = 2 · 10^10 tak pahunch sakta hai, 2^31 − 1 ke aage, to sums `long long` me rakho. Starter input padhta hai; jo line 0 print karti hai use badlo.
