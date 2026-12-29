**Class `WordReader` theek karo.** Ye do tarah ki layers ka stack chalata hai, **ek baar me ek word** leta hai aur turant jawab deta hai, sirf pehle words se rakhe hue se. Chhote texts par pattern `SA` ke jawab sahi hain. Text me `w` se zyada words hon to jawab hatne lagte hain. `SS` ya `AA` ke saath pehle word se hi galat hain. Store ka bataya size bhi aksar galat hota hai.

Word `d` numbers ki row $x$ hai. Wo pehli se aakhri layer tak jaata hai. Har layer pehle apna input scale karti hai,

$$u = \frac{x}{\sqrt{\text{mean}(x^2) + 0.000001}}$$

aur phir $x$ me kuch jodti hai:

- **Layer `S`** me `d` numbers ki teen rows $a, b, c$ aur ek state $h$ hai, shuru me zeros. Wo $h \leftarrow a \odot h + b \odot u$ karti hai aur phir $x \leftarrow x + c \odot h$, jahan $\odot$ number se number guna karta hai.
- **Layer `A`** me (d, d) shape ki teen matrices $Q, K, V$ hain. Wo aakhri `w` words dekhti hai, **abhi wala bhi** (text ke shuru me kam). Is layer ka word $s$ par scaled input $u_s$ ho, to weights in words $s$ par $(Q u) \cdot (K u_s) / \sqrt{d}$ ka softmax hain, aur wo $x \leftarrow x + \sum_s \text{weight}_s\, V u_s$ karti hai.

Word ka jawab aakhri layer ke baad ka $x$ hai.

- `WordReader(layers, d, w)` ko pairs `(kind, parts)` ki list milti hai: `("S", (a, b, c))` ya `("A", (Q, K, V))`.
- `feed(x)` agla word leta hai, shape (d,), aur uska jawab return karta hai, shape (d,). Ise `x` nahi badalna chahiye.
- `size()` batata hai ki ab tak ke words ke baad store ko kitne numbers chahiye: har layer `S` ke liye `d`, aur har layer `A` ke liye har us word ka `d` numbers ka ek key aur ek value jise wo abhi dekh sakti hai, abhi wala bhi.

Class ke aas paas ka program cases padhta hai, words ek ek karke deta hai aur result print karta hai.
