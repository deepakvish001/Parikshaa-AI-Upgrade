Ek training recipe chhoti machine par achhi chali. Ab wo badi machine par ja rahi hai, bade batches ke saath. Plan **epochs** mein likha hai, ek epoch yaani saare samples par ek pass, par program **steps** ginta hai. Recipe ko le jaane ka hisaab karo.

**Jodna.** Machine ek baar mein `batch` samples leti hai. Memory bachane ke liye `join` batches ke gradients jod kar weights ek baar badle ja sakte hain. Wo ek badlaav ek **step** hai. Step ka effective batch $B = \text{batch} \cdot \text{join}$ hai.

**Rate.** $B$ purana aur $B'$ naya effective batch ho, dono poore batches se liye gaye, to naya rate hai

$$\text{linear}: \ \text{rate} \cdot \frac{B'}{B} \qquad \text{root}: \ \text{rate} \cdot \sqrt{\frac{B'}{B}}$$

**Har epoch ke steps**, naye sizes ke saath. Samples ko batches mein kaato. Barabar na bate to ant mein ek chhota batch bachta hai: `keep` 1 ho to wo use hota hai, `keep` 0 ho to phenk diya jaata hai. Phir har `join` batches se ek step banta hai. Epoch ke ant mein `join` se kam batches bachen, to bhi unse **ek aakhri step** banta hai: agle epoch mein kuch nahi jaata.

**Plan.** Warm-up `warm` epochs chalta hai, poora ya aadha number, jaise 2.5. Steps mein ise **upar** round karo. `drops` mein likhi har epoch ginti ke baad rate girta hai; steps mein ye wo ginti guna har epoch ke steps hai. Poori training `epochs` epochs ki hai.

**`move_recipe(samples, epochs, rate, rule, keep, warm, drops, old, new)` likho.** `rule` ya `"linear"` hai ya `"root"`, `drops` poore numbers ki list hai aur khaali ho sakti hai, `old` aur `new` pairs `(batch, join)` hain. Naya rate, har epoch ke steps, warm-up ke steps, drops ki list steps mein, aur poori training ke steps return karo. Rate ko chhod kar sab exact poore numbers hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
