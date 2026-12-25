Ek festival committee ke do daan counters hain. Har counter par rakam kuch **stages** se guzar kar counter ke box mein pahunchti hai. Har stage aur box ek coroutine hai: use `send` se ek value milti hai, aur wo aage wale ko values `send` kar sakta hai.

**Ye chaar likho.** Har call ek aisa coroutine return kare jo **pehle se intezaar** kar raha ho, taaki us par turant `send` chal sake.

- `cut(fee, nxt)`: `x - fee` ko `nxt` ko bhejta hai, sirf tab jab wo 0 se zyaada ho.
- `atleast(low, nxt)`: `x` aage tabhi bhejta hai jab `x ≥ low` ho.
- `pack(k, nxt)`: `k` rakamein jama karke unka sum ek rakam ki tarah bhejta hai.
- `box(out)`: har rakam par ab tak ka box total text bana kar list `out` mein jodta hai.

`None` matlab counter din ke liye band. `cut` aur `atleast` use aage bhej dete hain. `pack` pehle adhoore group ka sum bhejta hai, agar usme koi rakam hai, phir `None` aage bhejta hai. `box` `end:total:count` jodta hai (total aur kitni rakamein pahunchi). Band hone ke baad agle din sab kuch khaali se shuru hota hai.

Program aapke coroutines se dono chains banata hai aur har send ke baad box mein jo aaya wo print karta hai.
