Ek godown me `n` crates ek chain me lage hain. Crate `i` ka weight `weight[i]` hai aur ek tag `next[i]`: uske theek peeche wale crate ka number (aakhri ke liye `0`). Chain crate `head` se shuru hoti hai.

Crates trolley loads me nikalte hain. Chain par aage se chalo aur crates ko ek ek karke abhi wale load me daalo. **Jaise hi load ka total weight `limit` ya usse zyada ho, load band ho jaata hai**, aur agla crate naya load shuru karta hai. Trolley upar se khaali hoti hai, isliye **har band load ke crates ulte order me nikalte hain**. Aakhir me bache crates, jo kabhi `limit` tak nahi pahunchte, haath se uthaye jaate hain aur **apna order rakhte hain**.

Function `flipLoads(n, limit, head, weight, next)` likho (Python aur C me: `flip_loads`) jo crate numbers usi order me lautaye jisme wo nikalte hain.
