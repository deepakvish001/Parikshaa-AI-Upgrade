Do numbers digits ki linked lists me diye hain, **units digit pehle**: chain `6 → 7 → 4 → 9 → 9` number 99476 hai. **`t` pairs me se har ek ke liye sum ki list banao, wo bhi units digit pehle, aur uske digits print karo.**

`addLists(a, b)` function likho (Python aur C me: `add_lists`) jo dono lists ke heads le aur sum ke digits wali **nayi** list ka head lautaaye. Input me har list ke digits list order me aate hain; pehle lists banao (asli nodes, ya array pool jisme index pointer ka kaam kare aur `-1`, `nullptr` / `null` ka), phir jodo.

Number me `10^5` digits tak ho sakte hain, jo kisi bhi built-in integer type me nahi aate. Numbers me leading zero nahi, sum me bhi nahi.

> **Note:** Dono numbers ki lambai alag ho sakti hai, aur aakhri column se bhi carry nikal sakta hai: 5 + 5 = 10 ki list `0 → 1` hai.
