Do bahut lambe totals linked lists me likhe hain, **har node me ek digit**, aur **sabse bada digit pehle**. **Har pair ka sum print karo.** Total me `10^5` digits tak ho sakte hain, jo kisi `long long` me nahi aate. Jaise `987` aur `45` se `1032` banta hai, aur `999` aur `1` se `1000`. Har total ki slips `1` se numbered hain.

`len` slips wale total me `h` pehli slip hai, `d[i]` slip `i` ka digit, aur `next[i]` slip `i` ke baad wali slip, ya `0` agar `i` aakhri hai.

`addLists(val, nxt, headA, headB, freeSlot)` function likho (Python me: `add_lists(val, nxt, head_a, head_b, free)`, C me: `add_lists(val, nxt, head_a, head_b, free_slot)`). Dono totals same arrays me hain: `val[i]` slip `i` ka digit aur `nxt[i]` agli slip hai, "koi nahi" ke liye `0`. `freeSlot` se aage ke slots khaali hain, sum ki har slip ki jagah ke saath; sum wahin banao. Sum ki pehli slip lautaao. **Jodne ke liye total ko integer ya string me mat badlo**: chains par digit digit jodo. Chaho to asli nodes bana sakte ho.

> **Note:** Jodna units digit se hota hai, par chains doosre sire se shuru hoti hain. Har place ke liye pehli slip se dobara chalna bahut slow hai.
