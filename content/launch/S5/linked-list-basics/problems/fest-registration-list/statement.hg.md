Tumhe roll numbers us order me milte hain jisme students ne event me register kiya. Har ek ko linked list ke **aakhir** me jodo. **Har event ke liye list ki lambai print karo, phir head se tail tak roll numbers.**

Singly linked list do pointers ke saath rakho: `head` (pehla node) aur `tail` (aakhri node). `pushBack(v)` function likho (Python aur C me: `push_back`) jo value `v` ka node aakhir me jode aur dono ko sahi rakhe. `head` aur `tail` function tak kaise pahunchte hain wo language par hai; starter code me dikhta hai.

Asli nodes bana sakte ho, ya arrays me rakho (array pool): node `i` ki value `val[i]` aur agla node `nxt[i]` hai, aur node `0`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Ek event me `10^5` students ho sakte hain. Har append head se aakhir tak chale to kul lagbhag `5 · 10^9` steps ho jaate hain, jo bahut slow hai. Tail pointer se har append kuch hi steps ka hai.
