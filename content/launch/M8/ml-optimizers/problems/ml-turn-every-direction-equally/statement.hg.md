Ek layer ke weights `p` rows aur `q` columns ki matrix $W$ hain. Uska gradient bhi matrix hai, aur usme aksar kuch dishayen baaki sabse sau guna zyada tez hoti hain. Tab saada step layer ko sirf unhi kuch dishaon mein badalta hai. Hume aisa step chahiye jisme har disha ki lagbhag barabar chale.

Koi bhi matrix dishaon ke sum ki tarah likhi ja sakti hai, jahan $u_i$ ek doosre se right angle par hain aur unki lambai 1 hai, $v_i$ bhi waise hi, aur strengths $s_i$ negative nahi hain:

$$X = \sum_i s_i\, u_i v_i^\top$$

Ek **levelling round** har strength ko isse badal deta hai:

$$s_i \leftarrow 1.5\, s_i - 0.5\, s_i^3$$

aur saare $u_i$ aur $v_i$ ko waisa hi chhodta hai. 0 aur 1 ke beech ki strength is tarah 1 ki taraf chadhti hai, aur 0 wali strength 0 hi rehti hai.

Memory $M$ zeros se shuru hoti hai. Gradient $G$ wala ek training step isi kram mein ye karta hai:

- $M \leftarrow \text{beta} \cdot M + G$;
- $X = M / \|M\|_F$, jahan $\|M\|_F$ saari entries ke squares ke sum ka root hai; agar $M$ poori zeros hai, to $X$ bhi poori zeros hai;
- $X$ par theek `rounds` levelling rounds, jinse $Q$ milta hai;
- $W \leftarrow W - lr \cdot Q$.

Levelling khud $M$ ko kabhi nahi badalti.

**`equal_turns(w, grads, steps, lr, beta, rounds)` likho.** `w` ka shape `(p, q)` hai aur `grads` ka `(c, p, q)`. Steps ke number 0 se shuru hain, aur step `i` `grads[i % c]` leta hai. `steps` steps ke baad ke weights return karo. Inputs ko mat badalna.

Layer mein hazaaron rows aur do columns ho sakte hain, ya iska ulta. Function ke aas paas ka program cases padhta hai aur result print karta hai.
