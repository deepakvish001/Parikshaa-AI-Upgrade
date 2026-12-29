Har naya notice board par **sabse upar** lagta hai. Tumhe notice numbers lagne ke order me milte hain. **Har board ke liye upar se neeche numbers print karo.**

Har board ko singly linked list rakho jiska head sabse upar wala notice ho. `pushFront(head, v)` function likho (Python aur C me: `push_front`) jo value `v` ka naya node banaye, use abhi ke head ke aage jode, aur **naya head lautaaye**. Phir head se list chal kar values print karo.

Asli nodes bana sakte ho, ya arrays me rakho (array pool): node `i` ki value `val[i]` aur agla node `nxt[i]` hai, aur node `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Naya board khaali list hai: uska head `0` (null) hai. Pehla `pushFront` us par bhi chalna chahiye: naya node null ko point karta hai aur head ban jaata hai.
