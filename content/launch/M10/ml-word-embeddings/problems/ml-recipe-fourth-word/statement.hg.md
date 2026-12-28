Ek recipe app ke paas har shabd ka ek vector hai. Wo ek khel khelti hai: "atta se roti, to chawal se kya?" Pehle shabd se doosre tak ka kadam teesre shabd se dobara liya jaata hai, aur app us disha mein shabd dhoondhti hai.

`E` ki row $i$ shabd $i$ ka vector $e_i$ hai. Pehle har vector ko lambai 1 par laya jaata hai:

$$z_i = \frac{e_i}{\|e_i\|}$$

Yahan $\|e_i\|$ yaani $e_i$ ki lambai. Sirf zeros wali row zero vector hi rehti hai.

Ek sawaal mein teen word ids $a$, $b$, $c$ hain: "$a$ se $b$, to $c$ se kya?" Target hai

$$g = z_b - z_a + z_c$$

Shabd $i$ ka score $z_i$ aur $g$ ke beech ka cosine hai, yaani $\frac{z_i \cdot g}{\|z_i\| \, \|g\|}$. Score 0 hai agar $z_i$ zero vector ho, ya $g$ ki lambai `0.000000001` se kam ho.

Jawab sabse zyada score wala shabd hai, par **diye hue teen shabdon mein se kabhi nahi**. Jo scores sabse bade score se zyada se zyada `0.000000001` neeche hain, wo uske barabar maane jaate hain. Barabar scores mein sabse chhoti id jeetti hai. Sawaal ki teen ids mein se koi dobara bhi aa sakti hai.

**`fourth_words(E, questions)` likho.** `E` ki shape `(V, d)` hai aur `questions` ki `(m, 3)`, har sawaal ki ek row $a$, $b$, $c$. Shape `(m,)` ke do arrays return karo: jawab ki ids aur unke scores. Inputs ko mat badalna.
