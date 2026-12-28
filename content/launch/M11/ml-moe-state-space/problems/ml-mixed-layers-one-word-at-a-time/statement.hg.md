Tutor ke helper model mein do kism ki layers ka dher hai. Student type karta jaata hai aur model ko **ek baar mein ek word** milta hai. Use turant jawab dena hai, isliye wo sirf wahi use kar sakta hai jo usne pehle ke words se store kiya hai.

Word `d` numbers ki ek row $x$ hai. Wo pehli se aakhri layer tak jaata hai. Har layer pehle apna input scale karti hai,

$$u = \frac{x}{\sqrt{\text{mean}(x^2) + 0.000001}}$$

aur phir $x$ mein kuch jodti hai:

- **Layer `S`** ke paas `d` numbers ki teen rows $a, b, c$ hain aur ek state $h$, jo shuru mein zero hai. Wo $h \leftarrow a \odot h + b \odot u$ karti hai aur phir $x \leftarrow x + c \odot h$, jahan $\odot$ number by number guna hai.
- **Layer `A`** ke paas shape (d, d) ki teen matrices $Q, K, V$ hain. Wo aakhri `w` words dekhti hai, **abhi wala bhi inmein hai** (text ke shuru mein kam). $u_s$ word $s$ par isi layer ka scaled input hai. Weights in words $s$ par $(Q u) \cdot (K u_s) / \sqrt{d}$ ka softmax hain, aur wo $x \leftarrow x + \sum_s \text{weight}_s\, V u_s$ karti hai.

Word ka jawab aakhri layer ke baad ka $x$ hai.

**Kharabi.** Starter ki class chalti hai, aur pattern `SA` par chhote texts ke jawab sahi hain. Text mein `w` se zyada words hon to jawab bhatak jaate hain. `SS` ya `AA` jaise pattern par wo pehle word se hi galat hain. Store ka bataya hua size bhi aksar galat hota hai.

**Class `WordReader` ko theek karo.**

- `WordReader(layers, d, w)` ko pairs `(kind, parts)` ki list milti hai: `("S", (a, b, c))` ya `("A", (Q, K, V))`.
- `feed(x)` agla word leta hai, shape (d,), aur uska jawab lautata hai, shape (d,). Use `x` ko badalna nahi hai.
- `size()` batata hai ki ab tak ke words ke baad store ko kitne numbers chahiye: har layer `S` ke liye `d`, aur har layer `A` ke liye `d` numbers ki ek key aur ek value har us word ki jo use abhi dikhta hai, abhi wala bhi ginkar.

Class ke aas paas ka program cases padhta hai, words ek ek karke deta hai aur result print karta hai.
