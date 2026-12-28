Ek program ne mall ke $n$ shoppers ko groups mein daala. Mall ko har shopper ka asli type bhi pata hai. Humein teen score chahiye jo bataayen ki dono baantne ke tareeke kitna milte hain.

$c_{ij}$ un shoppers ki ginti hai jo banaye gaye group $i$ mein hain aur jinka asli type $j$ hai. $a_i$ banaye gaye group $i$ ka size hai aur $b_j$ type $j$ ke shoppers ki ginti.

**Rand index.** Shoppers ke har pair ko dekho. Dono tareeke ek pair par sehmat hain jab dono unhe saath rakhte hain, ya dono unhe alag rakhte hain. Rand index un pairs ka hissa hai jin par dono sehmat hain. Ek hi shopper ho to koi pair nahi: jawab 1 hai.

**Purity.** Har banaye gaye group ka naam uske sabse aam asli type par rakha jaata hai. Purity un shoppers ka hissa hai jinka type unke group ka naam hai:

$$\text{purity} = \frac{1}{n} \sum_i \max_j c_{ij}$$

**NMI**, natural logs ke saath. Jin cells mein $c_{ij} = 0$ hai wo kuch nahi jodte.

$$I = \sum_{i,j} \frac{c_{ij}}{n} \log \frac{n \cdot c_{ij}}{a_i \cdot b_j}$$

$$H_a = -\sum_i \frac{a_i}{n} \log \frac{a_i}{n}, \quad H_b = -\sum_j \frac{b_j}{n} \log \frac{b_j}{n}$$

$$\text{NMI} = \frac{2 \cdot I}{H_a + H_b}$$

Agar $H_a + H_b = 0$ ho, to dono tareeke sabko ek hi group mein rakhte hain, aur NMI 1 hai.

**`compare_groups(made, true)` likho.** Dono `n` lambai ke 1-D integer arrays hain. Label sirf ek naam hai: wo koi bhi poora number ho sakta hai, negative bhi. Rand index, purity aur NMI isi kram mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
