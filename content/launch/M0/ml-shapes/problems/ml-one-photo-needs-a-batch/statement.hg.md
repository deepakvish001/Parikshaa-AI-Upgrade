School ke notice board ki black and white photo brightness ke numbers ki ek table hai. Uska shape `(h, w)` hai: `h` rows aur `w` columns. Jis bhi disha mein hum gin sakte hain, use **axis** kehte hain, to photo ke 2 axes hain.

School ke paas ek bana banaya function `machine` hai. Wo kabhi ek akeli photo nahi leta. Wo **batch** leta hai, yaani photos ka dher, jiske 4 axes is kram mein hain:

`(photos, rows, columns, colours)`

Dher ki har photo ke liye `machine` us photo ka sabse chhota number dhoondhta hai aur use us photo ke saare numbers se ghata deta hai. Is tarah sabse kaala dot 0 ban jaata hai. Wo usi 4-axis shape ka array wapas deta hai.

**`clean_one(photo)` likho.** Ise `(h, w)` shape ki ek photo milti hai. `machine` ko ye photo 1 photo aur 1 colour wale dher ki tarah do, aur result ko phir se `(h, w)` shape ki table bana kar return karo.

Photo bahut patli ho sakti hai: `h` ya `w` 1 ho sakta hai. Tab bhi jawab mein poore 2 axes hone chahiye, `(h, w)`.

Function ke aas paas ka program cases padhta hai aur result print karta hai. `machine` wahan pehle se likha hai.
