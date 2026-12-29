Word vectors se jawab do: "`a` ka jo rishta `b` se hai, `c` ka kisse?" Pehle shabd se doosre tak ka step teesre shabd se dobara lo, aur us disha wala shabd dhoondo.

`E` ki row $i$ shabd $i$ ka vector $e_i$ hai. Pehle har vector ko length 1 par laao:

$$z_i = \frac{e_i}{\|e_i\|}$$

Yahan $\|e_i\|$, $e_i$ ki length hai. Sirf zeros wali row zero vector hi rehti hai.

Sawaal me teen word ids $a$, $b$, $c$ hain: "$a$ se $b$, to $c$ se kya?" Target hai

$$g = z_b - z_a + z_c$$

Shabd $i$ ka score $z_i$ aur $g$ ke beech cosine hai, yaani $\frac{z_i \cdot g}{\|z_i\| \, \|g\|}$. $z_i$ zero vector ho, ya $g$ ki length `0.000000001` se neeche ho, to score 0 hai.

Jawab sabse bade score wala shabd hai, par **diye gaye teen shabdon me se kabhi nahi**. Sabse bade score se zyada se zyada `0.000000001` neeche wale scores uske barabar maane jaate hain. Barabar scores me sabse chhoti id jeetti hai. Sawaal ki teen ids repeat ho sakti hain.

**`fourth_words(E, questions)` likho.** `E` ki shape `(V, d)` hai aur `questions` ki `(m, 3)`, har sawaal ki ek row $a$, $b$, $c$. `(m,)` shape ke do arrays return karo: answer ids aur unke scores. Inputs ko mat badalna.

App ka example: "atta se roti, to rice se kya?"
