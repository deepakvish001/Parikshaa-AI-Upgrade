Slopes ki table $J$ (`m` outputs by `n` inputs) bharo, forward aur reverse mode mein se sasta wala use karke:

$$J_{ij} = \frac{\partial \, \text{output}_i}{\partial \, \text{input}_j}$$

**Reverse** ek output se peeche chalta hai; ek pass se ek row. **Forward** har number ko twin banata hai, `value` ke saath `rate` (inputs ek chuni hui direction mein badhen to value kitni tezi se badalti hai); har operation apne result ke dono banata hai.

Program ek **tape** hai, har line par ek node, 0 se numbered. `leaf 2.5` ek number hai, `add 0 1` aur `mul 0 1` do pehle wale nodes jodte hain, `pow 3 2` node 3 ki whole power 2 hai, aur `tanh 4` aur `exp 1` ek node lete hain. Pehle `n` nodes leaves hain: inputs. Baad wala `leaf` constant hai aur use column nahi milta.

Starter mein reverse engine hai (`Entry` jisme `value`, `slope`, `settle()`, jo slopes **jodta** hai aur kabhi saaf nahi karta, aur `wipe(entries)`) aur `replay(tape, start, constant)`, jo tape ko `start` ke `n` objects par chalata hai, har baad wale leaf ke liye `constant(v)` call karta hai aur saare nodes return karta hai.

**Do cheezein likho.**

1. Class `Twin` jisme `+`, `*` (do twins), `**` (0 se 4 tak whole number), `.tanh()` aur `.exp()` ho. Akele `Twin(v)` ka rate 0 hai.
2. `slope_table(tape, n, outs)`: `outs` mein `m` output nodes hain; koi node input bhi ho sakta hai aur do baar aa sakta hai. Wo tareeka lo jisme **kam passes** lagein: forward ko `n`, reverse ko `m`. Tie par forward. `(way, passes, table)` return karo, jahan `way` `"forward"` ya `"reverse"` hai aur `table` mein `n` numbers ki `m` rows.

Power 0 se value 1 aati hai jo badalti nahi, base 0 ho tab bhi.
