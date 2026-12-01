Kendriya Vidyalaya Jhansi ke saalana fest me Arjun har event ka registration desk chalata hai. Jab koi student register karta hai, Arjun roll number us event ki list ke **end par** likhta hai. Desk band hone par wo list shuru se padhta hai aur teacher ko batata hai ki kitne students ne register kiya.

Tumhe roll numbers usi kram me milte hain jisme students ne register kiya. **Har event ke liye list ki length print karo, aur phir list ke head se tail tak roll numbers.**

Har list ko do pointers wali singly linked list ki tarah rakho: `head` (pehla node) aur `tail` (aakhri node). Ek function `pushBack(v)` likho (Python aur C me: `push_back`) jo value `v` ka node end par jode aur `head` aur `tail` dono ko sahi rakhe. `head` aur `tail` function tak kaise pahunchte hain ye language par nirbhar hai; starter code ye dikhata hai.

Tum pointers ya references se asli nodes bana sakte ho, ya nodes ko arrays me rakh sakte ho (ek array pool): node `i` ki value `val[i]` hai aur agla node `nxt[i]`, aur node `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Ek event me `10^5` students ho sakte hain. Agar har append pehle head se end tak chalta hai, to ye walks milkar lagbhag `5 · 10^9` steps ho jaati hain, jo bahut dheema hai. Tail pointer ke saath har append bas kuch steps hai.
