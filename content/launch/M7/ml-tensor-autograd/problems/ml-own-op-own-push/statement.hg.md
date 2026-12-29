Chhote array autograd engine mein do custom ops unke apne backward pass ke saath jodo.

Har array ek `Sheet` hai jisme `value`, usi shape ka `slope`, `parents`, aur ek `push` hota hai jo parents mein slopes jodta hai. Ek helper taiyaar hai: `sheet.own(result, back)` `result` value wala naya `Sheet` return karta hai; push mein wo naye sheet ke slope ke saath `back(slope)` call karta hai aur jo wapas aaye (`sheet` ke shape ka) use `sheet.slope` mein jodta hai.

Yahan saari sheets ke do axes hain. **Do functions likho, har ek naya `Sheet` return kare.**

1. `soft_top(sheet)`, har row $x$ ka smooth maximum (natural log), ek column rakhte hue:

$$\text{out} = \log \sum_j \exp(x_j)$$

Push ko iska asli derivative lagana hai. `1000` ya `-1000` jaisi values par step by step `exp` aur `log` infinity dete hain; tumhara wahan bhi sahi ho.

2. `snap(sheet, step, lo, hi)` har number ko mote grid par round karta hai:

$$\text{out} = \min(hi, \max(lo, step \cdot \lfloor x / step + 0.5 \rfloor))$$

Iska asli slope lagbhag har jagah 0 hai, to push ko **natak** karna hai: jahan `lo ≤ x ≤ hi` (`x` rounding se pehle wala number), slope waisa hi nikal jaata hai; baaki jagah 0.

Program in dono aur taiyaar ops se graph banata hai, aakhri sheet ke har number par slope 1 rakhta hai aur leaves ke slopes print karta hai. `value` ko mat badalna.
