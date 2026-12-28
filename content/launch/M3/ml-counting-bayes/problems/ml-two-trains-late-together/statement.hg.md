Ek student roz train badalti hai. `n` dinon tak usne likha ki dono trains kitne minute late thi. Train ko kisi din **late** tab kehte hain jab wo `limit` minute se **zyada** late ho; theek `limit` minute ho to wo time par hi maani jaati hai.

$A$ event hai "pehli train late hai" aur $B$ event hai "doosri train late hai". Notes ke hisaab se kisi event ka chance un `n` dinon ka wo hissa hai jinmein wo event hua.

Do events **independent** tab hote hain jab ek se doosre ke baare mein kuch pata nahi chalta. Tab dono ke saath hone ka chance dono chances ka product hota hai:

$$P(A \text{ and } B) = P(A) \cdot P(B)$$

Notes isse kitne door hain, ye dekhne ke liye use gap chahiye

$$\text{gap} = P(A \text{ and } B) - P(A) \cdot P(B)$$

Gap 0 se upar ho to trains aksar saath mein late hoti hain. Gap 0 se neeche ho to jab ek late hoti hai, doosri aksar time par hoti hai.

**`late_together(first, second, limit)` likho.** `first` aur `second` minutes ke 1-D integer arrays hain, barabar length ke; dono mein jagah `i` ek hi din hai. Chaar numbers isi order mein return karo: $P(A)$, $P(B)$, $P(A \text{ and } B)$ aur gap, **apne sign ke saath**.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
