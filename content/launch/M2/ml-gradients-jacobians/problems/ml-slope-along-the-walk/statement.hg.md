Har point ke liye di hui disha me surface ki slope, aur wahan ki sabse badi mumkin slope lautao.

**Gradient** har axis ki slopes ki row hai, jaise `[east slope, north slope]`. **Walk $w$ ki slope** batati hai ki shuruaat me $w$ ki disha me **ek unit doori** par height kitni badhti hai. Walks `[3, 4]` aur `[30, 40]` ek hi disha me hain, to slope same. **Sabse steep slope** us point par kisi bhi disha ki sabse badi slope hai.

**`walk_slopes(grads, walks)` likho.** Dono shape `(n, d)` ke float arrays hain: `grads` ki row `i` point `i` ka gradient, `walks` ki row `i` wahan se walk.

**Lambai `n` ke do 1-D arrays return karo:** har walk ki slope, aur har point ki sabse steep slope.

- Poori 0 walk ki slope `0`.
- Poora 0 gradient dono jawab `0` deta hai.
- Walk ki slope negative ho sakti hai.

Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
