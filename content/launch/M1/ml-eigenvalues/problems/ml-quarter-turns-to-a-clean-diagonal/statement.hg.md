Ek photo printer mein `n` inks hain. Symmetric table `S` mein entry (i, j) batati hai ki inks `i` aur `j` ek doosre mein kitni leak karti hain. **Leak energy** diagonal ke bahar ki saari entries ke squares ka sum hai, dono halves gine jaate hain. Printer ko aisi table chahiye jisme koi leak na ho.

Wo ek baar mein sirf do inks milata hai. Pair (p, q) ka **turn**, jahan p < q, ek angle $a$ leta hai aur purani do inks se do nayi banata hai. $c = \cos a$, $s = \sin a$ aur

$$R = \begin{bmatrix} c & -s \\ s & c \end{bmatrix}$$

p aur q ki jagahon par, aur baaki har jagah identity table, to table ban jaati hai $R^\top S R$. Angle aisa chuna jaata hai ki nayi table mein

- entry (p, q) 0 ho
- p wali diagonal entry q wali se **chhoti na ho**

Agar dono baatein pehle se sahi hain, to kuch nahi ghoomta. Agar sirf doosri galat hai, to turn ek quarter turn hai: dono inks jagah badalti hain. Kai angles ye kaam kar sakte hain. Unmein farq sirf un signs ka hai jo na energy mein dikhte hain na diagonal mein.

Ek **sweep** saare pairs se ek baar guzarta hai, is kram mein: (0, 1), (0, 2), …, (0, n-1), (1, 2), …, (n-2, n-1). Har turn us table par kaam karta hai jo pichhle turn ne chhodi.

**`clean_by_turns(S, sweeps)` likho.** `S` ek `(n, n)` float array hai. `sweeps` sweeps karo aur do arrays return karo: har ek turn ke baad ki leak energy, yaani `sweeps` · n(n-1)/2 numbers, aur aakhri table ka diagonal, apne kram mein. `S` ko mat badalna: program ye check karta hai aur badla ho to `the inputs were changed` print karta hai.
