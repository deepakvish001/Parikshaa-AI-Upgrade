Ek sorting office poore saal ka hisaab ek hi paper roll par rakhta hai, beech mein koi gap nahi, aur use **tokens** (wo tukde jo language model padhta hai) mein chahiye. Roll pehle se whole numbers ki ek row hai, har number ek **symbol**.

**Merge table** batati hai ki kaunse padosi jud sakte hain. Rule number $r$ (uski **rank**, 0 se ginkar) `left[r]` aur uske turant baad `right[r]` ko jodkar ek naya symbol banata hai, jiska number hai

$$\text{new} = \text{base} + r$$

Jodne ka office ka tareeka:

1. Row ke saare padosi pairs dekho aur wo pair dhoondho jiski table mein **sabse kam rank** hai.
2. Wo pair jahan jahan hai, **har** jagah jodo, left se right. Jin jagahon ka ek symbol common ho, wo dono nahi jud sakti: `a a a` mein rule `a a` ho to pehle do judte hain aur teesra rehta hai.
3. Nayi row ke saath phir shuru karo, jab tak koi padosi pair table mein na bache.

Office ka program bilkul yahi karta hai: har rule ke liye poori row dobara padhta hai. Jawab sahi hain, par 100000 symbols ka roll jo hazaaron rules use kare, raat bhar chalta hai. Tumhara function **wahi row** lagbhag ek second mein de.

**`merge_roll(ids, left, right, base)` likho.** `ids` 1-D `int64` array hai, shape `(n,)`, symbols 0 se `base - 1` tak. `left` aur `right` 1-D `int64` arrays hain, shape `(m,)`; `m` 0 bhi ho sakta hai. Rule `r` sirf `base + r` se chhote symbols use karta hai, aur koi pair table mein do baar nahi hai. Aakhri row 1-D integer array ki tarah return karo. Inputs ko mat badalna.
