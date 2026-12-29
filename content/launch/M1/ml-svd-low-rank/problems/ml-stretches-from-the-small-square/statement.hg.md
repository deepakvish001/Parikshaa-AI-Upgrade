Table `A` ki singular values (**stretches**) lautao, sabse badi pehle.

`A` me `m` rows aur `n` columns hain. `n` knobs ki setting $x$ se `m` microphones par $A x$ aata hai. Sirf $\|x\| = 1$ wali settings gini jaati hain, jahan $\|x\| = \sqrt{x_1^2 + \dots + x_n^2}$.

- **Pehla stretch** aisi settings me sabse bada $\|A x\|$ hai.
- **Doosra** un settings me sabse bada $\|A x\|$ jo pehli best setting se right angle par hon.
- Har agla saari pehle wali best settings se right angle par.

$\min(m, n)$ stretches ke baad sirf zeros aate hain.

**`stretches(A)` likho.** `A` `(m, n)` float array hai.

**Theek $\min(m, n)$ numbers ka array return karo: stretches, sabse bada pehle.** Pehle ke $10^{-6}$ guna se chhota stretch 0 maana jaata hai; koi test is limit ke paas nahi.

Table ka ek side bahut lamba ho sakta hai, par doosra chhota hai. `np.linalg.svd` accept hota hai, par maqsad khud banana hai: pehle sirf `np.linalg.eigvalsh` se try karo, jo symmetric square table ke eigenvalues deta hai.
