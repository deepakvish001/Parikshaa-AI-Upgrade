Ek railway me `n` stations hain. Uski saari lines ek hi **terminus** tak jaati hain. Baaki har station ka terminus ke raaste par theek ek **next station** hai, aur next station pakad kar chalte rehne se hamesha terminus aa jaata hai. Station numbers kisi khaas order me nahi hain.

Query `v k` ka matlab: ek train station `v` se chalti hai aur terminus ki taraf jaati hai.

**Har query ke liye wo station batao jahan train theek `k` stops ke baad hoti hai. Agar train ke `k` stops poore hone se pehle line khatam ho jaaye, to jawab `-1` hai.**

Function `kthStop(n, up, queries)` likho (Python aur C me: `kth_stop`). `up[i]` station `i` ke baad wala station hai, aur terminus ke liye `0` hai. Jawab queries ke order me lautao.
