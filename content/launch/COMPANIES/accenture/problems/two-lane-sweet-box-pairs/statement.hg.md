Alag galiyon ke orders ke wo pairs gino jinke laddoo ka jod `k` ka multiple hai. `n` orders hain. Order `i` me `qty[i]` laddoo hain aur wo gali `lane[i]` se hai. Ek dibbe me theek `k` laddoo aate hain.

Do orders ek chakkar me ja sakte hain agar **dono alag galiyon se hon** aur `qty[i] + qty[j]`, `k` ka multiple ho.

**Gino ki orders ke kitne pairs ek chakkar me ja sakte hain.** Ye sirf mumkin pairs ki ginti hai, to ek order kai pairs me ho sakta hai. Pair `(i, j)` aur `(j, i)` ek hi hai.

Function `countPairs(n, k, qty, lane)` likho (Python aur C me: `count_pairs`).
