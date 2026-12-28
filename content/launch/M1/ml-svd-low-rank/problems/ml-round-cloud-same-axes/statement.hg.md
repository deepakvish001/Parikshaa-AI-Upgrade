Ek darzi `n` customers ke `d` naap table `X` mein rakhta hai. Ye naap ek doosre ko dohrate hain: lambi baazu ke saath aksar lambi peeth aati hai. Logon ko compare karne se pehle wo naapon ko **barabar** karna chahta hai: har naap ka spread ek jaisa ho, aur koi do naap saath saath na chalein.

$\mu$ `X` ki mean row hai, to spreads ki table ye hai

$$C = \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)(x_i - \mu)^\top, \qquad M = C + \text{eps} \cdot I$$

`eps` tab kaam sambhalta hai jab koi naap kabhi badalta hi nahi. Row $x$ ko $(x - \mu) W$ barabar karta hai, jahan `(d, d)` table $W$ ko $W^\top M W = I$ poora karna hai.

Aisi kai tables $W$ hain, aur unmein se zyadatar customers ke cloud ko ghuma bhi deti hain, to naya column 1 baazu nahi rehta. Darzi ko wo wali chahiye jo cloud ko sabse kam hilaye. Sirf usi mein ye do baatein hain:

- $W$ symmetric hai
- har $v$ jo zero nahi hai uske liye $v^\top W v > 0$

**`even_out(X, Z, eps)` likho.** `X` ek `(n, d)` float array hai aur `Z` naye customers ka `(q, d)` float array. $\mu$ aur $W$ sirf `X` se nikalo. `Z` ki barabar ki hui rows ka `(q, d)` array return karo.

`np.linalg` ka har ready call use kar sakte ho.
