Kahani likhne wala program har step par ek word likhta hai. Uske log mein har step ke liye wo chances hain jo usne apni list ke `n` words ko diye. Jab program loop mein atakta hai, to kai steps tak lagataar use agle word ka lagbhag poora yakeen hota hai. Tum log padh kar wahi jagah dhoondte ho.

Ek step ki **entropy**, bits mein, hai

$$H = -\sum_{i} p_i \log_2 p_i$$

jahan $p_i$ word $i$ ka chance hai. Chance 0 wala word kuch nahi jodta. Step ke **effective choices** $2^{H}$ hain: 4 words ke beech barabar ka chunav theek 4 deta hai.

**`read_run(P, line, r)` likho.** `P` shape `(m, n)` ka float array hai, har row ek step. Teen cheezein return karo:

1. `m` entropies ka array,
2. `m` effective choices ka array,
3. lagataar `r` steps ke **pehle** aise hisse ka pehla step jiski saari entropies `line` se **sakht neeche** hon, ya `-1` agar aisa koi hissa nahi. Steps ki ginti 0 se hai.
