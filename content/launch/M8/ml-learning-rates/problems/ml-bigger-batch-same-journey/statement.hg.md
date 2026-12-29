**Epochs** mein likhe training plan ko naye batch size par le jao: naya rate aur step counts do.

Machine ek baar mein `batch` samples leti hai. Weights ek baar badalne se pehle `join` batches ke gradients jode ja sakte hain; wo badlav ek **step** hai. Effective batch $B = \text{batch} \cdot \text{join}$ hai.

**Rate.** Purana effective batch $B$ aur naya $B'$ (poore batches) ho to naya rate hai

$$\text{linear}: \ \text{rate} \cdot \frac{B'}{B} \qquad \text{root}: \ \text{rate} \cdot \sqrt{\frac{B'}{B}}$$

**Har epoch ke steps**, naye sizes se. Samples ko batches mein kaato. End mein bacha chhota batch `keep` 1 par use hota hai aur `keep` 0 par phenka jaata hai. Har `join` batches se ek step banta hai. Epoch ke end mein `join` se kam bachen to bhi wo **ek aakhri step** banate hain: agle epoch mein kuch nahi jaata.

**Plan.** Warm-up `warm` epochs chalta hai, whole ya half number jaise 2.5; steps mein use **upar** round karo. `drops` ke har epoch count ke baad rate girta hai; steps mein wo count guna har epoch ke steps hai. Run mein `epochs` epochs hain.

**`move_recipe(samples, epochs, rate, rule, keep, warm, drops, old, new)` likho.** `rule` `"linear"` ya `"root"` hai, `drops` whole numbers ki list (khaali ho sakti hai), `old` aur `new` `(batch, join)` pairs. Naya rate, har epoch ke steps, warm-up steps, steps mein drops ki list, aur poore run ke steps return karo. Rate ke alawa sab exact whole numbers hain.
