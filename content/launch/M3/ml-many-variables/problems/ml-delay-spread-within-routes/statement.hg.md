Kuch trains apne route ki wajah se late hoti hain, aur kuch aisi wajahon se jo roz badalti hain. Railway office jaanna chahta hai ki pahunchne ke time ke phailaav mein **route** ka haath kitna hai. Ek ek train ki list kho gayi hai. Bachi hain sirf parchiyan, jo station ke staff ne likhi thi. Ek parchi **ek hi** route ki kuch trains ke baare mein batati hai:

- `route`, `1` se `R` tak ka number;
- `count`, parchi kitni trains ke baare mein hai;
- `mean`, unka mean time;
- `var`, us mean ke aas paas unke time ka variance, divisor `count` ke saath.

Ek route ki kai parchiyan ho sakti hain. `count` 0 wali parchi kuch nahi kehti, uske baaki numbers chahe jo hon, aur kisi route mein ek bhi train na ho, ye bhi ho sakta hai.

Saari trains ko ek saath socho: kul $N$, aur mean $m$. Route $r$ mein $n_r$ trains hain, aur uski **saari** trains par mean $m_r$ aur variance $v_r$ hai (divisor $n_r$). Office ko ye chahiye:

$$\text{inside} = \frac{1}{N} \sum_{r} n_r v_r \qquad \text{between} = \frac{1}{N} \sum_{r} n_r (m_r - m)^2$$

$$\text{share} = \frac{\text{between}}{\text{inside} + \text{between}}$$

**`route_share(route, count, mean, var, R)` likho.** Pehle chaar 1-D arrays hain, har parchi ke liye ek value. Paanch numbers return karo: $m$, inside, between, inside + between, aur share. Agar inside + between zyada se zyada `0.000000001` ho, to share `0` hai. Inputs ko mat badalna.

Time ek fixed pal se gine gaye seconds mein hain, isliye wo million ke paas ho sakte hain jabki trains mein farq bas kuch seconds ka ho. Jawab unke liye bhi sahi rehna chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
