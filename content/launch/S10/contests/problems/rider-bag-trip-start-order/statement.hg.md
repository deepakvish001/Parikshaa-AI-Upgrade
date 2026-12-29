Orders `K` capacity wale bags me greedy tareeke se bharte hain. Batao trip `t` kis order se shuru hota hai.

- `n` orders line me hain. Order `i` me `w[i]` boxes hain. Bag me zyada se zyada `K` boxes aate hain, aur `K` chhota hai.
- Order `l` se khaali bag ke saath shuru karne wala rider orders `l, l+1, l+2, ...` kram me leta hai. Agla order fit ho to daal deta hai. Nahi to delivery karke khaali bag ke saath lautta hai aur use daalta hai. Order kabhi toot-ta nahi.
- To trip 1 order `l` se shuru hota hai, aur har naya trip us order se jo fit nahi hua.

`q` queries kram me hain:

- `1 i x`: ab se order `i` me `x` boxes hain.
- `2 l t`: **order `l` se shuru karne wale rider ke trip `t` ke pehle order ka number batao.** `t` se kam trips hon to jawab `-1` hai.

Function `tripStarts(n, K, w, queries)` likho (Python aur C me: `trip_starts`) jo type 2 queries ke jawab lautaye.
