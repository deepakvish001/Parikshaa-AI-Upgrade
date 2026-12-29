`n` cooks hain. Ek saal me cook `i` ne `w[i]` din dal banayi, aur iski dal `p[i]` percent chance se namkeen banti hai. `q` sawaal `l r j s` ke jawab do:

- Sirf cooks `l` se `r` duty par the. Aaj cook `i` ne banayi, iska chance `w[i]` bhaag `l..r` ke `w` ka total hai.
- Phir dal chakhi gayi: namkeen (`s = 1`) ya namkeen nahi (`s = 0`).

**Har sawaal ke liye, taste pata hone ke baad kya chance hai ki ye dal cook `j` (`l ≤ j ≤ r`) ne banayi?**

**Bayes' rule:** P(cook j, taste pata ho) = P(cook j) × P(taste, cook j ho) / P(taste), aur P(taste) sab duty wale cooks par `P(cook i) × P(taste, given cook i)` jodta hai.

Function `whoCooked(w, p, queries)` likho (Python aur C me: `who_cooked`) jo har sawaal ka fraction lowest terms me lautaye.
