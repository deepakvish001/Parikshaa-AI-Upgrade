Ek black and white photo ko aise function se chalao jo sirf batch leta hai, aur wapas 2-D table lautao.

Photo brightness numbers ki `(h, w)` shape wali table hai, yaani 2 axes.

Bana banaya function `machine` **batch** leta hai, yaani 4 axes wala photos ka stack: `(photos, rows, columns, colours)`. Wo har photo me se us photo ka sabse chhota number ghatata hai, to sabse gehra dot 0 ban jaata hai. Wo usi 4-axis shape ka array lautata hai.

**`clean_one(photo)` likho.** `photo` ki shape `(h, w)` hai. Use 1 colour wali 1 photo ke stack ke roop me `machine` ko do.

**Result ko `(h, w)` shape ki table ke roop me return karo.**

Photo bahut patli ho sakti hai: `h` ya `w` 1 ho sakta hai. Jawab me phir bhi theek 2 axes hone chahiye.

Aas paas ka program cases padhta hai aur results print karta hai. `machine` wahan pehle se likha hai.
