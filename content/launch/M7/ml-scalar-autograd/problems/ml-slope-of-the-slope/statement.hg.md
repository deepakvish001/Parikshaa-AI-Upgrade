Slope batata hai ki input hile to result kaise badalta hai. Par slope khud bhi badalta hai, aur kitni tezi se, ye **second derivative** hai: curve ka mod. `n` inputs hon to inputs ke har jode ke liye ek hota hai, list banane ke liye bahut zyada. Aksar ek hi disha $d$ kaafi hoti hai:

$$h_i = \sum_{j=1}^{n} \frac{\partial^2 f}{\partial x_i \, \partial x_j} \, d_j$$

Yaani $h_i$ batata hai ki saare inputs saath mein $d$ ki disha mein chalen to input `i` ka slope kitni tezi se badalta hai.

$f$ ka program ek **tape** hai, ek line mein ek node, 0 se numbered: `leaf 2.5` ek number hai, `add 0 1` aur `mul 0 1` do pehle wale nodes ko jodte hain, `pow 3 2` node 3 ki whole power 2 hai (0 se 4), `tanh 4` aur `exp 1` ek node lete hain. Pehle `n` nodes leaves hain, yaani inputs $x$. Baad ki `leaf` ek constant hai. Aakhri node $f$ hai.

Starter ke engine mein **har slope khud ek `Entry` ho sakta hai**, apne parents ke saath, isliye use yaad rehta hai ki wo kaise bana. Saari forward values taiyaar hain, aur `settle()`, `ledger_order`, `replay` aur do helpers bhi: `wipe(entries)` har slope ki jagah naya `0.0` rakhta hai, aur `worth(s)` ek `Entry` ya float ka plain number deta hai. `+` aur `*` entries aur plain numbers dono lete hain.

**Do cheezein likho.**

1. Paanch `push` functions, `+`, `*`, `**`, `tanh` aur `exp` ke liye. Har ek `out.slope` guna local slope ko har parent ke slope mein jodta hai. Entries ke saath kaam karo, unki `value` ke saath nahi, taaki slopes khate par aayein.
2. `bend(tape, xs, d)`, jo `(f, slopes, h)` return karta hai: number $f$, $f$ ke `n` slopes ki list aur `n` numbers $h_i$ ki list.

Jis input par $f$ nirbhar nahi, uska slope 0 hai aur $h_i = 0$. Power 0 ki value 1 hai aur wo badalti nahi, base 0 ho tab bhi. Saare jodon ki table bade tests ke liye bahut dheemi hai.
