Jis program ke `n` inputs aur `m` outputs hain, uski slopes ki ek table $J$ hoti hai, `m` rows aur `n` columns ki:

$$J_{ij} = \frac{\partial \, \text{output}_i}{\partial \, \text{input}_j}$$

Ise bharne ke do tareeke hain. **Reverse** tareeka ek output se shuru karke peeche chalta hai; ek pass se ek row milti hai. **Forward** tareeke mein peeche nahi chalna padta: har number judwa hai, ek `value` aur saath mein ek `rate`. Rate batata hai ki inputs ek chuni hui disha mein chalen to value kitni tezi se badalti hai. Har operation apne hisson ki value aur rate se result ki value aur rate banata hai.

Program ek **tape** hai, ek line mein ek node, 0 se numbered. `leaf 2.5` ek number hai, `add 0 1` aur `mul 0 1` do pehle wale nodes ko jodte hain, `pow 3 2` node 3 ki whole power 2 hai, aur `tanh 4` aur `exp 1` ek node lete hain. Pehle `n` nodes leaves hain: yahi inputs hain. Baad ki `leaf` ek constant hai aur use koi column nahi milta.

Starter mein reverse engine diya hai (`Entry` jisme `value`, `slope`, `settle()`, jo slopes **jodta** hai aur kabhi saaf nahi karta, aur `wipe(entries)`) aur `replay(tape, start, constant)`. Ye tape ko `start` ke `n` objects par chalata hai, har baad ki leaf ke liye `constant(v)` bulata hai aur saare nodes ki list return karta hai.

**Do cheezein likho.**

1. Class `Twin` jisme `+`, `*` (do twins), `**` (0 se 4 tak ka whole number), `.tanh()` aur `.exp()` ho. Akele `Twin(v)` ka rate 0 hai.
2. `slope_table(tape, n, outs)`: `outs` mein `m` output nodes hain; koi node input bhi ho sakta hai aur do baar bhi aa sakta hai. Wo tareeka lo jisme **kam passes** lagen: forward ko `n` chahiye, reverse ko `m`. Barabar ho to forward jao. `(way, passes, table)` return karo, jahan `way` `"forward"` ya `"reverse"` hai aur `table` mein `n` numbers wali `m` rows hain.

Power 0 ki value 1 hai aur wo badalti nahi, base 0 ho tab bhi.
