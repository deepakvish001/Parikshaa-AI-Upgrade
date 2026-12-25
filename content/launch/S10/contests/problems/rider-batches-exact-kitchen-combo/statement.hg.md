Ek food delivery app ke paas `n` orders hain, aane ke kram me. Order `i` kitchen `c[i]` banata hai.

App poori list ko **batches** me kaatta hai. Batch paas paas wale orders ka group hai. Har order theek ek batch me hota hai, aur ek batch me zyada se zyada `L` orders hote hain.

Kisi batch me koi kitchen **combo** deta hai agar us batch ke **theek `k`** orders usi ke hon. `k` se kam ya `k` se zyada ho to kuch nahi milta. Har combo se `R` rupaye milte hain, aur har batch par uske rider ke `F` rupaye lagte hain. Wahi kitchen kai batches me combo de sakta hai.

**Batches aise chuno ki total profit (combo ka paisa minus rider ka kharcha) jitna bada ho sake utna ho.** Profit negative bhi ho sakta hai.

Function `bestProfit(n, k, L, R, F, c)` likho (Python aur C me: `best_profit`) jo ye profit lautaye.
