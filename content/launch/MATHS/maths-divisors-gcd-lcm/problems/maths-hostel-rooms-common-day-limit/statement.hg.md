Ek corridor me `n` rooms hain. Room `i` ka student har `p[i]` din me kapde dhota hai, aur aaj (din `0`) sabne dhoye. **Sabse lambe padosi rooms ke block ki length batao jiska milne wala din zyada se zyada `L` ho.** Ek akela room bhi aisa na ho to jawab `0` hai.

Block us pehle aane wale din **phir milta hai** jab uske saare rooms dhote hain. Wo din unke periods ka **LCM** (least common multiple) hai: sabse chhota positive number jise har period divide karta hai.

Function `longestBlock(p, limit)` likho (Python aur C me: `longest_block`) jo ye length lautaye.
