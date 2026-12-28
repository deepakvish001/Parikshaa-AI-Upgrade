Ek broker kamre ka rent aise andaaza lagata hai: ek **base rent** `b`, aur har feature (size, floor, metro se doori) ka ek rate. Kamre kam hon to rates bekaabu ho sakte hain, isliye bade rates ko penalty deni padti hai. Base rent ko penalty nahi deni: wo har kamre mein hai, aur bas itna batata hai ki ilaaka kitna mehenga hai.

$n$ kamre hain, unki feature rows $x_i$ aur rent $y_i$ hain. Humein wo numbers chahiye jo is sum ko sabse chhota banate hain:

$$J(b, w) = \sum_{i=1}^{n} (y_i - b - x_i \cdot w)^2 + \lambda \sum_{j=1}^{d} w_j^2$$

Yahan $w$ mein $d$ rates hain aur $\lambda$ penalty ka size hai. Pehla hissa **sum** hai, mean nahi, aur $b$ doosre hisse mein nahi hai.

**`rent_line(X, y, lam)` likho.** `X` float array hai, shape `(n, d)`, `y` ki shape `(n,)` hai aur `lam` ek positive number hai. `b` (ek number) aur `w` (shape `(d,)`) return karo. `lam` positive hai, isliye sabse achha jawab hamesha ek hi hai, chahe kamre features se kam hon. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
