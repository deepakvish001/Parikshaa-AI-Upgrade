$f$ ki value, uske slopes aur uska **Hessian-vector product** (ek direction $d$ mein second derivatives) nikaalo, `n` inputs ke saath:

$$h_i = \sum_{j=1}^{n} \frac{\partial^2 f}{\partial x_i \, \partial x_j} \, d_j$$

Yaani $h_i$ batata hai ki saare inputs saath mein $d$ ki taraf badhen to input `i` ka slope kitni tezi se badalta hai.

$f$ ek **tape** hai, har line par ek node, 0 se numbered: `leaf 2.5` ek number hai, `add 0 1` aur `mul 0 1` do pehle wale nodes jodte hain, `pow 3 2` node 3 ki whole power 2 hai (0 se 4), `tanh 4` aur `exp 1` ek node lete hain. Pehle `n` nodes leaves hain, inputs $x$. Baad wala `leaf` constant hai. Aakhri node $f$ hai.

Starter ke engine mein **har slope khud ek `Entry` ho sakta hai**, apne parents ke saath. Forward values taiyaar hain, aur `settle()`, `ledger_order`, `replay`, `wipe(entries)` (har slope ki jagah naya `0.0`) aur `worth(s)` (`Entry` ya float ka plain number) bhi. `+` aur `*` entries aur plain numbers lete hain.

**Do cheezein likho.**

1. Paanch `push` functions: `+`, `*`, `**`, `tanh` aur `exp` ke. Har ek `out.slope` ko local slope se multiply karke har parent ke slope mein jodta hai. Entries ke saath kaam karo, unke `value` ke saath nahi, taaki slopes bhi record hon.
2. `bend(tape, xs, d)`, jo `(f, slopes, h)` return kare: number $f$, `n` slopes ki list aur `n` numbers $h_i$ ki list.

Jis input par $f$ depend nahi karta, uska slope 0 aur $h_i = 0$ hai. Power 0 se 1 aata hai jo badalta nahi, base 0 ho tab bhi. Saare pairs ki table bade tests ke liye bahut slow hai.
