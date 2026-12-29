`A` ko ek baar `L` aur `U` me todo, phir har din ki equations un parts se solve karo.

`A` `n × n` hai aur kabhi nahi badalta: $A_{ij}$ batata hai ki mark $j$ ka shift instrument $i$ ko kitna badalta hai. Har din readings ka naya column aata hai, aur humein shifts chahiye.

Parts:

- `order`: dobara lagayi table ki row `i` `A` ki row `order[i]` hai;
- `L`: `n × n`, diagonal par ones, upar zeros;
- `U`: `n × n`, diagonal ke neeche zeros;

taaki har $i, j$ ke liye

$$A_{\text{order}[i],\, j} = \sum_{m=0}^{n-1} L_{im} \cdot U_{mj}$$

Order ek niyam se tay hota hai. Step $c$ (0 se) par pehle $c$ columns saaf ho chuke hain. Jagah $c$ se neeche ki rows me wo lo jiska column $c$ wala number **size** me sabse bada ho, aur use jagah $c$ wali row se badal do. Sabse bade se `0.000000001` se kam chhote sizes uske barabar maane jaate hain; tab unme **sabse upar** wali row lo.

**Do functions likho.**

- `split(A)` `order` (1-D integer array), `L` aur `U` return karta hai.
- `solve_days(order, L, U, B)` ko parts aur `n × k` array `B` milta hai, har din ka ek column, aur wo $A X = B$ wala `n × k` array `X` return karta hai. Use `A` kabhi nahi dikhta.

Ready NumPy calls allowed hain, par `split` ke liye NumPy me koi nahi. `A` ka har din theek ek jawab hota hai. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
