Hostel mess me `n` cooks hain. Ek saal me cook `i` ne `w[i]` din dal banayi, aur jab ye cook banata hai to dal `p[i]` percent chance se namkeen banti hai.

Tumse `q` sawaal pooche jaate hain. Har sawaal `l r j s` hai:

- Us hafte sirf cooks `l` se `r` duty par the. Aaj ka cook inhi ke kaam ke dino me se hai: unka har `w` din barabar chance wala hai, to cook `i` ka chance hai `w[i]` bhaag `l..r` ke `w` ka total.
- Phir dal chakhi gayi: wo namkeen thi (`s = 1`) ya namkeen nahi thi (`s = 0`).

**Har sawaal ke liye, taste pata hone ke baad kya chance hai ki ye dal cook `j` (`l ≤ j ≤ r`) ne banayi?**

Yahan chance ko ulta ghumana hai. **Bayes' rule** kehta hai: P(cook j, taste pata ho) = P(cook j) × P(taste, cook j ho) / P(taste), aur P(taste) sab duty wale cooks par `P(cook i) × P(taste, given cook i)` jodta hai.

Function `whoCooked(w, p, queries)` likho (Python aur C me: `who_cooked`) jo har sawaal ka fraction lowest terms me lautaye.
