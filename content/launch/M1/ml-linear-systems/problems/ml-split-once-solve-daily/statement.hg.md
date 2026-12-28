Ek map office pahaadi par lage `n` nishaanon ko `n` instruments se dekhta hai. Table `A` kabhi nahi badalti: $A_{ij}$ batata hai ki nishaan $j$ ke khisakne se instrument $i$ kitna badalta hai. Har din readings ka ek naya column aata hai, aur office ko nishaanon ka khisakna jaanna hai.

`A` par mehnat wala kaam **ek hi baar** hona chahiye. Use teen hisson mein todo:

- `order`: nayi kram wali table ki row `i`, `A` ki row `order[i]` hai;
- `L`: `n × n` table, diagonal par ones aur uske upar zeros;
- `U`: `n × n` table, diagonal ke neeche zeros;

taaki har $i, j$ ke liye

$$A_{\text{order}[i],\, j} = \sum_{m=0}^{n-1} L_{im} \cdot U_{mj}$$

Kram ek rule se tay hai. Step $c$ par (0 se ginti) pehle $c$ columns saaf ho chuke hain. Jagah $c$ se neeche ki rows mein se wo lo jiska column $c$ wala number **size** mein sabse bada ho, aur use jagah $c$ wali row se badlo. Jo sizes sabse bade se `0.000000001` se kam neeche hain, wo uske barabar maane jaate hain, aur tab in rows mein se **sabse upar** wali li jaati hai.

**Do functions likho.**

- `split(A)` return karta hai `order` (1-D integer array), `L` aur `U`.
- `solve_days(order, L, U, B)` ko ye hisse aur `n × k` array `B` milta hai, har din ka ek column, aur wo `n × k` array `X` return karta hai jisme $A X = B$. Use `A` kabhi nahi dikhti.

Dono functions mein NumPy ke taiyaar calls ki ijaazat hai, par `split` ke liye NumPy mein koi taiyaar call nahi hai.

`A` ke liye har din theek ek jawab hota hai. Inputs ko mat badalna.

Functions ke aas paas ka program cases padhta hai aur result print karta hai.
