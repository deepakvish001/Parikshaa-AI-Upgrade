Weight matrix $W$ (`p` by `q`) ko aise steps se train karo jisme har direction ko lagbhag barabar awaaz mile.

Har matrix directions ka sum hai, jisme $u_i$ aapas mein right angle par aur length 1 ke hain, $v_i$ bhi, aur strengths $s_i \ge 0$:

$$X = \sum_i s_i\, u_i v_i^\top$$

Ek **levelling round** har strength ko badalta hai

$$s_i \leftarrow 1.5\, s_i - 0.5\, s_i^3$$

aur saare $u_i$, $v_i$ waise hi rakhta hai. 0 aur 1 ke beech ki strength 1 ki taraf chadhti hai; 0, 0 rehta hai.

Memory $M$ zeros se shuru. Gradient $G$ wala ek step, order mein:

- $M \leftarrow \text{beta} \cdot M + G$;
- $X = M / \|M\|_F$ ($\|M\|_F$ squared entries ke sum ka root); $M$ saare zeros ho to $X$ bhi;
- $X$ par theek `rounds` levelling rounds, jisse $Q$ milta hai;
- $W \leftarrow W - lr \cdot Q$.

Levelling $M$ ko kabhi nahi badalti.

**`equal_turns(w, grads, steps, lr, beta, rounds)` likho.** `w` `(p, q)`, `grads` `(c, p, q)`. Steps 0 se gine jaate hain, aur step `i` `grads[i % c]` use karta hai. `steps` steps ke baad weights return karo. Inputs ko mat badalna. Layer mein hazaaron rows aur do columns ho sakte hain, ya ulta.
