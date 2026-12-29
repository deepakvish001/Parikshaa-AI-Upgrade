`n` crates ek chain me hain: crate `i` ka weight `weight[i]` aur `next[i]`, uske peeche wale crate ka number (aakhri ke liye `0`). Chain crate `head` se shuru hoti hai. **Crate numbers usi order me lautao jisme wo nikalte hain.**

- Chain par aage se chalo aur crates ko ek ek karke abhi wale load me daalo.
- **Jaise hi load ka total weight `limit` ya usse zyada ho, load band ho jaata hai**, aur agla crate naya load shuru karta hai.
- **Har band load ke crates ulte order me nikalte hain.**
- Aakhir me bache crates, jo `limit` tak nahi pahunchte, **apna order rakhte hain**.

Function `flipLoads(n, limit, head, weight, next)` likho (Python aur C me: `flip_loads`).
