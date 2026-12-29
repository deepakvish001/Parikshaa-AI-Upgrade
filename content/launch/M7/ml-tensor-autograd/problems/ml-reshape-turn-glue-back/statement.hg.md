**Bug dhoondho** aur chhote autograd engine ko theek karo jiske slopes galat cells mein utarte hain. Uske teen ops sirf cells hilate hain:

- `reshape(x, shape)`: wahi cells, row by row padhe hue, naye shape mein.
- `turn(x, axes)`: axes naye order mein. Result ka axis number `q`, `x` ka axis `axes[q]` hai. Negative axis end se gina jaata hai, to `-1` aakhri hai.
- `glue(sheets, axis)`: do ya zyada sheets ek axis par jodi hui (wo negative bhi ho sakta hai). Us axis par unke size alag ho sakte hain. Ek hi sheet ek se zyada baar aa sakti hai.

Har ek naya `Sheet` banata hai jisme `value`, usi shape ka `slope`, `parents` aur `push` hota hai. `push` ko result ke har cell ka slope us cell mein **jodna** hai jahan se wo aaya: cell $c$ ka ghar $h(c)$ ho to,

$$\text{slope}_{p} = \sum_{c:\ h(c) = p} \text{slope}_c$$

Starter wala program **toota** hai. Har result ki values sahi hain. Do axes aur barabar size wali sheets ke tests sahi slopes dete the. Teen axes aur alag size wali sheets mein kuch slopes galat cells mein hain, aur kuch runs shape error se ruk jaate hain.

**Program theek karo** taaki har leaf ko sahi slope mile. Functions ke names aur arguments same rakho. Unke aas paas ka program **tape** chalata hai (har line par ek sheet) aur aakhri sheet se settle karta hai.
