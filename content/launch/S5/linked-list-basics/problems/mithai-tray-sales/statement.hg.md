Indore ki Sharma Sweets me mithai ke dibbe counter ki tray par ek row me khade hain. Har dibbe ka ek code hai. Grahak kabhi code nahi bolti. Wo kehti hai "baayein se teesra dibba dena", aur Sharma ji wo dibba nikaal kar uske daayein wale dibbon ko ek jagah baayein khiska dete hain, taaki row me khaali jagah na rahe.

Positions hamesha us pal tray par **bache hue** dibbon ko ginti hain, baayein se `1` se shuru. Tumhe row aur bikri kram se milti hain. **Har tray ke liye saari bikri ke baad bache dibbon ke codes baayein se daayein print karo. Agar koi dibba nahi bacha, to `EMPTY` print karo.**

Row ko ek singly linked list ki tarah rakho: head sabse baayein wala dibba hai. Ek function `deleteAt(head, p)` likho (Python aur C me: `delete_at`) jo position `p` ka node hataye aur **hatane ke baad list ka head lautaye**. Phir bikri ek ke baad ek lagao.

Tum pointers ya references se asli nodes bana sakte ho, ya nodes ko arrays me rakh sakte ho (ek array pool): node `i` input ka `i`-va dibba hai, `nxt[i]` uska agla node, aur node `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Position `1` bechna head ko hatata hai, isliye head badal jaata hai. Head ke aage rakha ek **dummy** node position `1` ko baaki har position jaisa bana deta hai.
