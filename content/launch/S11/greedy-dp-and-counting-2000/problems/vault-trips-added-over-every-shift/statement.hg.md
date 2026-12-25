Teller ke drawer me `0` se `c` rupaye tak aa sakte hain. Customers tay order me aate hain. Customer `i` paisa `a[i]` se badalta hai: positive value deposit hai, negative value withdrawal.

Har customer ke baad, agar drawer me `c` se zyada ho jaata, to teller **extra paisa vault me le jaata hai**. Agar `0` se kam ho jaata, to **kam pada paisa vault se laata hai**. Dono haalat me drawer `0..c` ke andar rehta hai, aur jitna paisa dhoya gaya wo gina jaata hai.

**Shift** lagataar customers ka koi bhi non-empty block hai. Har shift khaali drawer se shuru hoti hai.

**Saari `n·(n+1)/2` shifts me dono taraf dhoya gaya paisa jodo.** Use modulo `1000000007` print karo.

Function `totalCarried(c, a)` likho (Python aur C me: `total_carried`).
