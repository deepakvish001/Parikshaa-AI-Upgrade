Tree search chalao jahan har round mein `K` walkers ek shared tree mein utarte hain, aur virtual loss unhe alag-alag bhejta hai.

**`read_ahead(first, kids, prior, value, rounds, hands, lost, c)` likho**; `hands` `K` hai, `lost` `L`. Position `u` ke moves `first[u]`, `first[u] + 1`, … par le jaate hain, kul `kids[u]`; `kids[u]` = 0 matlab wahan game khatam. `prior[c]` `c` wale move ka pehla andaza hai. `value[u]`, $-1$ se $1$, batata hai `u` **wahan (`u` par) chalne wale player ke liye** kitna achha hai; players baari-baari chalte hain. Position **open** tab hai jab uske moves dekhe ja sakte hain; shuru mein sirf position 0 open hai, aur kisi move ki visit nahi.

**Ek round.** Walkers ek-ek karke position 0 se chalte hain. Jab tak position open hai, sabse bade score wala move lo:

$$\frac{W}{N} + c \cdot \text{prior} \cdot \frac{\sqrt{1 + \sum N}}{1 + N}$$

$N$ = move ki visits, $W$ = uske results ka jod **yahan chunne wale player ke liye**, $\sum N$ yahan ke saare moves par; $N$ 0 ho to $W/N$ 0. Best se `1e-9` ke andar: pehla lo.

Liye gaye har move par round khatam hone tak ek **mark** lagta hai. Chunne wale ke liye ek mark `L` extra visits jaisa hai, sab haari ($-1$).

Walker pehli aisi position par rukta hai jo open nahi. Is round ka koi aur walker wahan pehle ruk chuka ho to uski walk **bekaar (in vain)** hai: na visit na result, par uske marks round khatam hone tak rehte hain.

**Round khatam.** Saare marks mitao. Har walk jo bekaar nahi, apne har move ko ek asli visit aur aakhri position ki `value` deti hai, us player ke nazariye se jisne wo move chuna. Aakhri position open ho jaati hai, agar wahan game khatam nahi.

Position 0 ke har move ki asli visits, unka mean $W / N$ (bina visit 0), aur bekaar walks ki ginti **return karo**.
