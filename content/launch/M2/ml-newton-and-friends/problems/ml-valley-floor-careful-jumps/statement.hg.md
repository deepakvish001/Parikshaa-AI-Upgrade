Ek survey drone pahadi zameen par neechi jagah dhoondh raha hai. Jagah $x$, yaani `d` numbers ki list, par unchai ye hai:

$$f(x) = \frac{1}{2} x^\top A x - b \cdot x + \frac{1}{4} \sum_{j=1}^{d} c_j x_j^4$$

$A$ ek symmetric table hai aur har $c_j$ 0 se upar hai, isliye zameen aakhir mein har direction mein chadhti hai. Beech mein wo neeche ki taraf mud sakti hai, aur tab saada niyam "fit kiye katore ke sabse neeche wale point par kood jao" fail hota hai: shayad koi katora ho hi nahi. Katora ho tab bhi chhalaang bahut lambi ho sakti hai.

Maano $g$ slopes ka vector hai aur $H$ abhi ke $x$ par $f$ ke second derivatives ki table. Ye niyam dohrao:

1. Agar length $\|g\| \le$ `tol` hai, ya `most` chhalaangein lag chuki hain, to ruko.
2. Maano $e$ $H$ ka sabse chhota eigenvalue hai. Agar $e < \text{floor}$ hai, to $H$ ki har diagonal entry mein number $\text{floor} - e$ jodo, taaki sabse chhota eigenvalue `floor` ban jaaye. Isse chhalaang **shifted** kehlati hai. Nahi to $H$ ko waisa hi rehne do.
3. Is $H$ ke saath $H s = -g$ solve karo.
4. $t = 1$ se shuru karo. Jab tak $f(x + t s) > f(x) + \text{share} \cdot t \cdot (g \cdot s)$ hai, $t$ ko aadha karo. Har baar ek **halving** gini jaati hai.
5. $x + t s$ par jao. Ye ek chhalaang hai.

**`find_floor(A, b, c, x0, floor, share, tol, most)` likho.** `A` ka shape `(d, d)` hai; `b`, `c` aur `x0` ka shape `(d,)` hai; baaki saade numbers hain. Chaar cheezein return karo: aakhri $x$, shape `(d,)`, chhalaangon ki ginti, saari chhalaangon ki kul halvings, aur shifted chhalaangon ki ginti. Inputs ko mat badalna.

Jis shuruaat par saare slopes 0 hain wo turant ruk jaati hai, pahad ki choti par bhi. Function ke aas paas ka program cases padhta hai aur result print karta hai.
