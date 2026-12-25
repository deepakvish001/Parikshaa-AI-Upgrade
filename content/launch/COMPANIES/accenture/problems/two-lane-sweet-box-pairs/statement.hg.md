Ek mithai stall par tyohaar ke `n` orders hain. Order `i` me `qty[i]` laddoo chahiye aur wo gali number `lane[i]` se aaya hai. Ek dibbe me theek `k` laddoo aate hain.

Stall do orders ek chakkar me bhej sakta hai agar **dono orders alag galiyon se hon** aur dono ke laddoo milkar poore dibbe bharein, ek bhi na bache: `qty[i] + qty[j]`, `k` ka multiple ho.

**Gino ki orders ke kitne pairs ek chakkar me ja sakte hain.** Ye sirf mumkin pairs ki ginti hai, to ek order kai pairs me ho sakta hai. Pair `(i, j)` aur `(j, i)` ek hi hai.

Function `countPairs(n, k, qty, lane)` likho (Python aur C me: `count_pairs`).
