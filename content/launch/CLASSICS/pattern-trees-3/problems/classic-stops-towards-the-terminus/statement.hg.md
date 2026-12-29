Har query ke liye batao ki terminus ki taraf `k` stops ke baad train kahan hai. `n` stations hain. Saari lines ek hi **terminus** tak jaati hain, aur baaki har station ka raaste par theek ek **next station** hai. Next station pakad kar chalte rehne se hamesha terminus aata hai. Station numbers kisi khaas order me nahi.

Query `v k` matlab: train station `v` se chalti hai aur terminus ki taraf jaati hai.

**Har query ke liye wo station batao jahan train theek `k` stops ke baad hoti hai. Agar `k` stops se pehle line khatam ho jaaye, to jawab `-1` hai.**

Function `kthStop(n, up, queries)` likho (Python aur C me: `kth_stop`). `up[i]` station `i` ke baad wala station hai, aur terminus ke liye `0`. Jawab queries ke order me lautao.
