Ek haathi reserve ek convex polygon hai. Uske kone `n` khambe hain, jo **counter-clockwise** diye gaye hain, poore number wale coordinates par. Koi teen khambe ek line me nahi hain.

Rangers ek khambe se doosre khambe tak ek seedhi baad lagana chahte hain. Wo reserve ko do hisson me baant deti hai. Dono jhundon ko kaafi jagah mile, isliye **dono hisson ka area kam se kam `K / 2` hona chahiye**. Yaani har hisse ke area ka do guna kam se kam `K` ho.

**Khambon ke wo pairs gino jinke beech baad lag sakti hai.** Khambe `i` se `j` wali aur `j` se `i` wali baad ek hi hai.

Dhyan do ki polygon ki side par lagi baad ek hisse ka area 0 chhodti hai, to wo kabhi allowed nahi.

Function `countFences(n, k, x, y)` likho (Python aur C me: `count_fences`) jo ye ginti lautaye.
