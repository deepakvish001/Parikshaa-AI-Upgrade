Multi-head **self-attention** ke multiplications gino aur batao ki uske attention maps kitne bytes lete hain. Text me `n` tokens hain (token yaani word ya word ka tukda), isliye uska **attention map**, weights ki table, `n` rows aur `n` columns ka hai.

Kaam `heads` hisson me banta hai, jinhe **heads** kehte hain. Har head ka apna map hai aur wo `d / heads` numbers ki lists ke saath kaam karta hai, jahan `d` token ki list ka size hai. Ek layer ek text ke liye ye karti hai:

1. Chaar matrix products, har ek `(n, d)` shape ki table guna `(d, d)` shape ki matrix. Ye queries, keys aur values banate hain, aur ant me result mix karte hain.
2. Har head me scores: `(n, d / heads)` guna `(d / heads, n)`.
3. Har head me mix: map `(n, n)` guna values `(n, d / heads)`.

`(a, b)` aur `(b, c)` table ke product me `a · b · c` multiplications lagte hain. Sirf in products ke multiplications gino; softmax, scaling aur jod chhod do.

Model me aisi `layers` layers hain aur wo ek saath `n` tokens wale `batch` texts padhta hai. Training ke waqt **saare** texts, layers aur heads ke maps memory me rakhe jaate hain. Memory me aur kuch nahi ginte.

**`attention_bill(batch, heads, layers, n, d, dtype)` likho.** Pehle paanch Python whole numbers hain, `d`, `heads` se poora bhaag hota hai, aur `dtype` NumPy type ka naam hai: `float16`, `float32` ya `float64`, jo har number ke 2, 4 aur 8 bytes lete hain. **Do whole numbers return karo:** poore batch ke multiplications, aur saare maps ke bytes. Dono har digit tak exact hon, aur $2^{63}$ se bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
