**Interviewer:** "Mere liye ek attention head likho, formula se lekar aise code tak jo asli batch par chale. Main tedhe inputs dunga, isliye socho ki kaunsi rows bigad sakti hain."

Ek sentence mein `n` jagah hain, aur jagah $i$ par vector $x_i$ hai. Kuch jagah sirf bharne ke liye hain (blank): `real[i]` word ke liye 1 aur blank ke liye 0 hai. Har jagah se hum ek query, ek key aur ek value banate hain:

$$q_i = x_i W_q, \quad k_i = x_i W_k, \quad v_i = x_i W_v$$

Jagah $i$ jagah $j$ ko tabhi dekh sakti hai jab $j \le i$ ho **aur** jagah $j$ word ho. Aise jode ka score hai

$$s_{ij} = \frac{q_i \cdot k_j}{\sqrt{h}}$$

jahan $h$ key ki lambai hai. Jagah $i$ ke weights ye hisse hain

$$a_{ij} = \frac{\exp(s_{ij})}{\sum_{m} \exp(s_{im})}$$

jisme sum un jagah $m$ par hai jinhe $i$ dekh sakti hai. Jise nahi dekh sakti uska weight 0 hai. Jagah $i$ ka output $\sum_j a_{ij} v_j$ hai.

- Blank jagah ko bhi output milta hai, apne se pehle ke words se.
- Agar jagah $i$ kuch bhi nahi dekh sakti, to uske saare weights aur poora output 0 hai.
- Score hazaaron mein ho sakte hain. Jawab phir bhi normal number hona chahiye.

**`look_back(x, wq, wk, wv, real)` likho.** Shapes hain `(n, d)`, `(d, h)`, `(d, h)`, `(d, v)` aur `(n,)`. Outputs, shape `(n, v)`, aur weights, shape `(n, n)`, return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
