Machine kiraye par lene se pehle tum jaanna chahte ho ki attention ka kharch kitna hai. **Self-attention** mein har token (shabd ya shabd ka tukda) har token se poochta hai, khud se bhi. Isliye `n` tokens ke text ka **attention map**, yaani weights ki table, `n` rows aur `n` columns ki hoti hai.

Kaam `heads` hisson mein bantta hai, jinhe **heads** kehte hain. Har head ka apna map hota hai aur wo `d / heads` numbers ki lists par kaam karta hai, jahan `d` ek token ki list ka size hai. Ek layer ek text ke liye ye karti hai:

1. Chaar matrix products, har ek mein shape `(n, d)` ki table guna shape `(d, d)` ka matrix. Inse queries, keys aur values banti hain, aur ant mein result mix hota hai.
2. Har head mein scores: `(n, d / heads)` guna `(d / heads, n)`.
3. Har head mein mix: map `(n, n)` guna values `(n, d / heads)`.

`(a, b)` aur `(b, c)` tables ke product mein `a · b · c` multiplications lagte hain. Sirf in products ke multiplications gino; softmax, scaling aur jod ko chhod do.

Model mein aisi `layers` layers hain aur wo ek saath `n` tokens ke `batch` texts padhta hai. Training ke dauraan **saare** texts, layers aur heads ke maps memory mein rehte hain. Memory mein aur kuch nahi ginna hai.

**`attention_bill(batch, heads, layers, n, d, dtype)` likho.** Pehle paanch Python ke whole numbers hain, `d` ko `heads` se poora divide kar sakte hain, aur `dtype` NumPy ke type ka naam hai: `float16`, `float32` ya `float64`, jo har number ke 2, 4 aur 8 bytes lete hain. Do whole numbers return karo: poore batch ke multiplications, aur saare maps ke bytes. Dono ka har digit sahi hona chahiye, aur wo $2^{63}$ se bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
