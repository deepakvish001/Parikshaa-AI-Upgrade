Results board par runners sabse tez (sabse kam time) se upar se likhe hain. Time second ke sauve hisse me hai, yaani `1250` matlab 12.50 second. Board par pehle se `n` runners order me hain. Aur runners **ek ek karke** judte hain, aur time upar se neeche badhta rehna chahiye. Kisi ke **same time** wala naya runner un **sabke baad** aata hai.

**Har board ke liye saare naye runners judne ke baad upar se neeche bib numbers print karo.**

Board ko time se sorted singly linked list rakho. `insertSorted(head, x)` function likho (Python aur C me: `insert_sorted`) jo node `x` ko uski jagah jode aur **head lautaaye**.

Asli nodes bana sakte ho, ya arrays me rakho (array pool): board ke runners input order me nodes `1, 2, 3, …` hain, node `i` ka time `tm[i]` aur agla node `nxt[i]` hai, aur node `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Board shuru me khaali ho sakta hai (`n = 0`). Naya runner sabse tez ho sakta hai (head badalta hai) ya sabse dheema (aakhri node ke baad jaata hai). Head ke aage ek **dummy** node dono sambhaal leta hai.
