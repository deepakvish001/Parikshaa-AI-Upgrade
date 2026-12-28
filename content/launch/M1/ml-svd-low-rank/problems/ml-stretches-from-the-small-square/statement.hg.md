Ek sound desk mein `n` knobs hain, aur hall mein `m` microphones khade hain. Knobs ko list $x$ par set karo to microphones list $A x$ sunte hain, jahan `A` ek table hai jisme `m` rows aur `n` columns hain. Hum sirf length 1 wali settings lete hain: $\|x\| = 1$, jahan $\|x\| = \sqrt{x_1^2 + \dots + x_n^2}$.

- **Pehla stretch** wo sabse bada $\|A x\|$ hai jo length 1 ki koi bhi setting de sakti hai.
- **Doosra stretch** length 1 ki un settings mein sabse bada $\|A x\|$ hai jo pehli sabse achhi setting se right angle par hain.
- Har agla stretch isi tarah milta hai, pehle ki saari sabse achhi settings se right angle par.

$\min(m, n)$ stretches ke baad sirf zero aa sakte hain, isliye hum wahin rukte hain.

**`stretches(A)` likho.** `A` ek `(m, n)` float array hai. Theek $\min(m, n)$ numbers ka array return karo: stretches, sabse bada pehle. Jo stretch pehle wale ke $10^{-6}$ guna se chhota ho, wo 0 gina jaata hai. Koi test is limit ke paas nahi aata.

Table ki ek side bahut lambi ho sakti hai, par doosri chhoti hai. NumPy mein in numbers ke liye ready function `np.linalg.svd` hai, aur judge use maan leta hai. Par yahan asli baat inhe khud banana hai. Pehle sirf `np.linalg.eigvalsh` se try karo, jo symmetric square table ke eigenvalues deta hai.
