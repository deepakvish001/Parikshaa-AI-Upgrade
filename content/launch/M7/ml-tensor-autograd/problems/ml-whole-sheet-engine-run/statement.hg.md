Ab poora engine jodne ka samay hai. Ek recorded program, yaani **tape**, ek ke baad ek array banata hai; kuch kai baar kaam aate hain, kuch broadcasting se khinchte hain. Ant mein har leaf ko pata hona chahiye ki uske har number se result kaise badalta hai.

Har array ek `Sheet` hai jisme `value`, usi shape ka `slope` jo zero se shuru hota hai, uske `parents`, aur ek `push` hai: bina argument ka function jo is sheet ka slope, local derivative se guna karke, parents ke slopes mein **jodta** hai. Ye hisse taiyaar hain: `ledger_order(root)`, `settle()`, aur `shrink(slope, shape)`, jo slope ko un axes par sum karta hai jinhe broadcasting ne kheencha tha, taaki uska shape phir se diya hua shape ho.

**`do_step(name, sheets, extra)` likho.** Ye list `sheets` se ek nayi `Sheet` banata hai aur use sahi `parents` aur `push` deta hai.

| name | sheets | extra | value |
|---|---|---|---|
| `add`, `mul` | 2 | `None` | number dar number, broadcasting ke saath |
| `matmul` | 2 | `None` | `a @ b`, dono mein kam se kam 2 axes, aakhri do se pehle ke axes broadcast hote hain |
| `tanh`, `exp` | 1 | `None` | number dar number |
| `sum`, `max` | 1 | `(axis, keep)` | ek axis par, ya sab par agar `axis` `None` ho; `keep` hi `keepdims` hai |
| `reshape` | 1 | naya shape | wahi numbers usi kram mein |
| `turn` | 1 | axes | result ka axis `i` sheet ka axis `axes[i]` hai |
| `pick` | 1 | rows ka array | pehle axis par `value[rows]` |
| `glue` | 1 ya zyada | axis | sheets ek maujood axis par judi hui |

$A$ aur $B$ ke batched product ke liye, jab result par slope $G$ hai, shrink se pehle:

$$\text{slope}_A \mathrel{+}= G B^\top, \quad \text{slope}_B \mathrel{+}= A^\top G$$

jahan $\top$ sirf aakhri do axes badalta hai. `max` ke barabar jeetne wale slope barabar baantte hain. `pick` mein rows dohraayi ja sakti hain, ek hi sheet ek step mein do baar aa sakti hai, aur axis ya row negative ho sakti hai.

Program aakhri sheet ko uske har number par slope 1 ke saath settle karta hai. Jis leaf ko result istemaal nahi karta uska slope 0 rehta hai.
