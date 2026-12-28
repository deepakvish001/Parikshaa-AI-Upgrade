Pune ki ek lab crop photos ke liye model train karti hai. Model mein `k` optional parts hain, aur lab ne unki **har** on/off setting chalayi: $2^k$ runs, har ek ka ek score (zyada matlab behtar).

Part `j` ka **gain** us setting mein, jahan `j` off hai, ye hai: sirf `j` ko on karne ke baad ka score, minus pehle ka score. To har part ke $2^{k-1}$ gains hain, baaki parts ki har setting ke liye ek. Paper aksar inmein se bas ek dikhata hai. Har part ke liye ye batao:

1. **alone**: uska gain jab baaki saare parts off hain;
2. **last**: uska gain jab baaki saare parts on hain;
3. **mean**: uske saare $2^{k-1}$ gains ka seedha average;
4. **share**: saare parts off se shuru karo aur ek ek karke on karo, jab tak sab on na ho jaayein. Saare $k!$ orders barabar chance wale hain. Share matlab part `j` ke on hone ke pal par uske gain ka average;
5. **both ways**: `1` agar uska kam se kam ek gain 0 se upar aur kam se kam ek 0 se neeche hai, warna `0`.

**`part_effects(on, score)` likho.** `on` shape `(2**k, k)` ka integer array hai jisme 0 aur 1 hain, aur `score` length `2**k` ka integer array; `on` ki row `r` wo setting hai jise `score[r]` mila. Rows **kisi bhi order** mein aati hain. Pehle chaar numbers ka shape `(k, 4)` ka float array return karo, aur paanchve ka length `k` ka integer array. Inputs ko mat badalna.
