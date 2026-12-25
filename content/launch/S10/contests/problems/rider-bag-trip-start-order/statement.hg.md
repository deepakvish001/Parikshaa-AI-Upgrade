Ek food delivery kitchen me `n` orders ek line me rakhe hain. Order `i` me `w[i]` khaane ke box hain. Rider ke bag me zyada se zyada `K` box aate hain, aur `K` chhota hai.

Rider se kaha ja sakta hai ki wo khaali bag lekar order `l` se shuru kare. Wo orders `l, l+1, l+2, ...` isi kram me ek ek karke leta hai. Agla order bag me fit ho to wo use daal leta hai. Fit na ho to wo pehle delivery par jaata hai, khaali bag ke saath lautta hai, aur phir wo order daalta hai. Order kabhi toda nahi jaata. Isliye trip 1 order `l` se shuru hoti hai, aur har nayi trip us order se jo fit nahi hua tha.

Kitchen orders aksar badalta hai. Do tarah ki `q` queries kram se sambhalo:

- `1 i x`: ab se order `i` me `x` box hain.
- `2 l t`: **order `l` se shuru karne wale rider ke liye us order ka number batao jisse uski trip `t` shuru hoti hai.** Agar orders khatam hone tak uski `t` se kam trips banti hain, to jawab `-1` hai.

Function `tripStarts(n, K, w, queries)` likho (Python aur C me: `trip_starts`) jo type 2 queries ke jawab lautaye.
