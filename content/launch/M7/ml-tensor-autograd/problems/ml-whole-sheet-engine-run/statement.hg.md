Chhote tensor autograd engine ka har op banao, taaki ek recorded program (**tape**) chalne ke baad har leaf ko uska slope mile.

Har array ek `Sheet` hai jisme `value`, usi shape ka zero se shuru `slope`, `parents`, aur ek `push` hai: bina argument ka function jo is sheet ka slope, local derivative se multiply karke, parents ke slopes mein **jodta** hai. Taiyaar hain: `ledger_order(root)`, `settle()`, aur `shrink(slope, shape)`, jo broadcasting se stretch hue axes par slope ko sum karta hai.

**`do_step(name, sheets, extra)` likho.** Ye list `sheets` se ek naya `Sheet` sahi `parents` aur `push` ke saath banata hai.

| name | sheets | extra | value |
|---|---|---|---|
| `add`, `mul` | 2 | `None` | number by number, broadcasting ke saath |
| `matmul` | 2 | `None` | `a @ b`, har ek ke kam se kam 2 axes, aakhri do se pehle wale axes broadcast |
| `tanh`, `exp` | 1 | `None` | number by number |
| `sum`, `max` | 1 | `(axis, keep)` | ek axis par, ya `axis` `None` ho to sab par; `keep` yaani `keepdims` |
| `reshape` | 1 | naya shape | wahi numbers usi order mein |
| `turn` | 1 | axes | result ka axis `i` sheet ka axis `axes[i]` hai |
| `pick` | 1 | rows ka array | pehle axis par `value[rows]` |
| `glue` | 1 ya zyada | axis | sheets ek maujooda axis par jodi hui |

$A$ aur $B$ ke batched product mein result ka slope $G$ ho, to shrink se pehle:

$$\text{slope}_A \mathrel{+}= G B^\top, \quad \text{slope}_B \mathrel{+}= A^\top G$$

jahan $\top$ sirf aakhri do axes badalta hai. `max` ke barabar winners slope barabar baant-te hain. `pick` ki rows repeat ho sakti hain, ek hi sheet ek step mein do baar ho sakti hai, aur axis ya row negative ho sakti hai.

Program aakhri sheet ke har number par slope 1 rakhkar settle karta hai. Jo leaf result mein use nahi hota uska slope 0 rehta hai.
